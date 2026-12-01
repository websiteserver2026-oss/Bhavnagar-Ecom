'use client'

import { useEffect, useState, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  Heart,
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  Star,
  ChevronRight,
  ChevronDown,
  Minus,
  Plus,
  Ruler,
  X,
  Gem,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useCart } from '@/lib/CartContext'
import { supabase, mapSupabaseProduct } from '@/lib/supabase'
import { sampleProducts } from '@/lib/products'
import ReviewSection from '@/components/product/ReviewSection'
import { calculateProductPrice } from '@/lib/priceUtils'
import { computeManufacturingSku } from '@/lib/skuUtils'
import { StoneShapeIcon } from '@/components/ui/StoneShapeIcons'

const US_SIZE_CHART_ROWS = [
  { size: 'US 4', diameter: '14.9 mm', circ: '46.8 mm' },
  { size: 'US 4.5', diameter: '15.3 mm', circ: '48.0 mm' },
  { size: 'US 5', diameter: '15.7 mm', circ: '49.3 mm' },
  { size: 'US 5.5', diameter: '16.1 mm', circ: '50.6 mm' },
  { size: 'US 6', diameter: '16.5 mm', circ: '51.9 mm' },
  { size: 'US 6.5', diameter: '16.9 mm', circ: '53.1 mm' },
  { size: 'US 7', diameter: '17.3 mm', circ: '54.4 mm' },
  { size: 'US 7.5', diameter: '17.7 mm', circ: '55.7 mm' },
  { size: 'US 8', diameter: '18.1 mm', circ: '57.0 mm' },
  { size: 'US 8.5', diameter: '18.5 mm', circ: '58.3 mm' },
  { size: 'US 9', diameter: '19.0 mm', circ: '59.5 mm' },
  { size: 'US 10', diameter: '19.8 mm', circ: '62.1 mm' },
]

export default function ProductDetailPage() {
  const { slug } = useParams()
  const router = useRouter()
  const { addToCart, buyNow } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [rate999, setRate999] = useState(null)
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false)
  const [isSizeOpen, setIsSizeOpen] = useState(false)
  const [isKaratOpen, setIsKaratOpen] = useState(false)
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)
  const [isSpecificationsOpen, setIsSpecificationsOpen] = useState(false)
  const [isShippingOpen, setIsShippingOpen] = useState(false)
  const [isReturnOpen, setIsReturnOpen] = useState(false)
  const [activeDetailTab, setActiveDetailTab] = useState('specifications')

  // Selected options state
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColour, setSelectedColour] = useState(null)
  const [selectedKarat, setSelectedKarat] = useState(null)
  const [selectedShape, setSelectedShape] = useState(null)
  const [selectedDiamondWeight, setSelectedDiamondWeight] = useState(null)
  const [quantity, setQuantity] = useState(1)

  // Touch states for swipe
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const minSwipeDistance = 50

  // Engraving state
  const [hasEngraving, setHasEngraving] = useState('No')
  const [isEngravingOpen, setIsEngravingOpen] = useState(false)
  const [engravingFont, setEngravingFont] = useState('Garamond')
  const [engravingText, setEngravingText] = useState('')
  const [confirmedEngraving, setConfirmedEngraving] = useState(false)

  // Wishlist & Cart status
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [cartStatus, setCartStatus] = useState('ADD TO BAG')
  const [reviewsStats, setReviewsStats] = useState({ count: 0, average: 0 })

  // US ZIP Delivery Estimator
  const [zipCode, setZipCode] = useState('')
  const [deliveryInfo, setDeliveryInfo] = useState(null)
  const [isCheckingDelivery, setIsCheckingDelivery] = useState(false)

  const checkDelivery = () => {
    const cleanZip = zipCode.trim()
    if (!/^\d{5}$/.test(cleanZip)) {
      setDeliveryInfo({ error: 'Please enter a valid 5-digit US ZIP code (e.g. 10001).' })
      return
    }
    setIsCheckingDelivery(true)
    setDeliveryInfo(null)

    setTimeout(() => {
      const estDate = new Date()
      estDate.setDate(estDate.getDate() + 5)
      const dateStr = estDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
      setDeliveryInfo({
        success: true,
        zip: cleanZip,
        date: dateStr,
      })
      setIsCheckingDelivery(false)
    }, 250)
  }

  const sizeDropdownRef = useRef(null)
  const karatDropdownRef = useRef(null)
  const engravingDropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (sizeDropdownRef.current && !sizeDropdownRef.current.contains(event.target)) {
        setIsSizeOpen(false)
      }
      if (karatDropdownRef.current && !karatDropdownRef.current.contains(event.target)) {
        setIsKaratOpen(false)
      }
      if (engravingDropdownRef.current && !engravingDropdownRef.current.contains(event.target)) {
        setIsEngravingOpen(false)
        if (!confirmedEngraving) {
          setEngravingText('')
          setEngravingFont('Garamond')
          setHasEngraving('No')
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [confirmedEngraving])

  // Fetch product & gold rate
  useEffect(() => {
    if (!slug) return

    async function fetchProductAndGoldRate() {
      try {
        setLoading(true)

        const ratePromise = supabase
          .from('gold_rates')
          .select('rate_999')
          .eq('id', 1)
          .maybeSingle()

        const productPromise = supabase
          .from('products')
          .select('*')
          .eq('slug', slug)
          .eq('is_active', true)
          .single()

        const [productRes, rateRes] = await Promise.all([productPromise, ratePromise])

        if (!rateRes.error && rateRes.data) {
          setRate999(rateRes.data.rate_999)
        }

        const { data, error } = productRes

        if (error || !data) {
          const fallbackProduct = sampleProducts.find((p) => p.slug === slug)
          if (fallbackProduct) {
            setProduct(fallbackProduct)
            setSelectedSize(fallbackProduct.size_options?.[0] || null)
            const fallbackColour =
              fallbackProduct.colour_variants?.[0]?.colour || fallbackProduct.colour_options?.[0] || null
            setSelectedColour(fallbackColour)
            if (fallbackProduct.colour_variants?.[0]?.shapes?.length > 0) {
              setSelectedShape(fallbackProduct.colour_variants[0].shapes[0].shape_id)
            }
            setSelectedKarat(fallbackProduct.karat || null)
            if (fallbackProduct.diamond_weight_variants?.length > 0) {
              setSelectedDiamondWeight(fallbackProduct.diamond_weight_variants[0].weight)
            }
          } else {
            setProduct(null)
          }
        } else {
          const mapped = mapSupabaseProduct(data)
          setProduct(mapped)
          setSelectedSize(mapped.size_options?.[0] || null)
          const mappedColour = mapped.colour_variants?.[0]?.colour || mapped.colour_options?.[0] || null
          setSelectedColour(mappedColour)
          if (mapped.colour_variants?.[0]?.shapes?.length > 0) {
            setSelectedShape(mapped.colour_variants[0].shapes[0].shape_id)
          }
          setSelectedKarat(mapped.karat || null)
        }
      } catch (err) {
        console.error('[ProductDetail] Unexpected fetch error:', err)
        const fallbackProduct = sampleProducts.find((p) => p.slug === slug)
        if (fallbackProduct) {
          setProduct(fallbackProduct)
          setSelectedSize(fallbackProduct.size_options?.[0] || null)
          const fallbackColour =
            fallbackProduct.colour_variants?.[0]?.colour || fallbackProduct.colour_options?.[0] || null
          setSelectedColour(fallbackColour)
          if (fallbackProduct.colour_variants?.[0]?.shapes?.length > 0) {
            setSelectedShape(fallbackProduct.colour_variants[0].shapes[0].shape_id)
          }
          setSelectedKarat(fallbackProduct.karat || null)
        } else {
          setProduct(null)
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProductAndGoldRate()
  }, [slug])

  // Fetch reviews count and average rating
  useEffect(() => {
    if (!product?.id) return

    async function fetchReviewStats() {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('rating')
          .eq('product_id', product.id)
          .eq('is_approved', true)

        if (!error && data) {
          const count = data.length
          const average = count > 0 ? data.reduce((sum, r) => sum + r.rating, 0) / count : 0
          setReviewsStats({ count, average })
        }
      } catch (err) {
        console.error('[ProductDetail] fetch stats error:', err)
      }
    }

    fetchReviewStats()
  }, [product?.id])

  // Sync wishlist status
  useEffect(() => {
    if (!product) return

    const checkWishlist = () => {
      try {
        if (typeof window !== 'undefined') {
          const stored = localStorage.getItem('ira-wishlist')
          if (stored) {
            const list = JSON.parse(stored)
            if (Array.isArray(list)) {
              setIsWishlisted(list.some((id) => String(id) === String(product.id)))
              return
            }
          }
        }
        setIsWishlisted(false)
      } catch (err) {
        setIsWishlisted(false)
      }
    }

    checkWishlist()

    if (typeof window !== 'undefined') {
      window.addEventListener('wishlist-updated', checkWishlist)
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('wishlist-updated', checkWishlist)
      }
    }
  }, [product])

  useEffect(() => {
    if (product && typeof window !== 'undefined') {
      document.title = `${product.name} | Blush & Brilliance`
    }
  }, [product])

  useEffect(() => {
    if (product?.diamond_price_matrix && selectedShape) {
      const availableWeights = product.diamond_price_matrix.filter((v) => v.shape_id === selectedShape)
      if (availableWeights.length > 0) {
        setSelectedDiamondWeight((current) => {
          if (!availableWeights.some((v) => v.weight === current)) {
            return availableWeights[0].weight
          }
          return current
        })
      } else {
        setSelectedDiamondWeight(null)
      }
    }
  }, [selectedShape, product?.diamond_price_matrix])

  const increaseQty = () => setQuantity((prev) => prev + 1)
  const decreaseQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))

  const toggleWishlist = () => {
    if (!product) return
    try {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem('ira-wishlist')
        let list = stored ? JSON.parse(stored) : []
        if (!Array.isArray(list)) list = []

        const productIdStr = String(product.id)
        const isCurrentlyWishlisted = list.some((id) => String(id) === productIdStr)

        if (isCurrentlyWishlisted) {
          list = list.filter((id) => String(id) !== productIdStr)
        } else {
          list.push(product.id)
        }

        localStorage.setItem('ira-wishlist', JSON.stringify(list))
        setIsWishlisted(!isCurrentlyWishlisted)
        window.dispatchEvent(new Event('wishlist-updated'))
      }
    } catch (err) {
      console.error('Error saving wishlist:', err)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    for (let i = 0; i < quantity; i++) {
      addToCart(
        product,
        selectedSize,
        selectedColour,
        selectedKarat,
        selectedShape,
        hasEngraving === 'Yes',
        engravingFont,
        engravingText,
        selectedDiamondWeight
      )
    }
    setCartStatus('ADDED TO BAG ✓')
    setTimeout(() => {
      setCartStatus('ADD TO BAG')
    }, 2000)
  }

  const handleBuyNow = () => {
    if (!product) return
    buyNow(
      product,
      selectedSize,
      selectedColour,
      selectedKarat,
      selectedShape,
      hasEngraving === 'Yes',
      engravingFont,
      engravingText,
      selectedDiamondWeight,
      quantity
    )
    router.push('/checkout')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
        <Navbar />
        <div className="flex-grow flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-2 border-[#CFA886]/20 border-t-[#CFA886] rounded-full animate-spin"></div>
            <p className="font-inter text-xs tracking-[2px] text-[#3A2D27]/60 uppercase">
              Loading Masterpiece...
            </p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <h1 className="font-serif text-4xl mb-4 text-[#3A2D27]">Masterpiece Not Found</h1>
          <p className="text-[#3A2D27]/70 mb-8 max-w-md text-sm leading-relaxed">
            The jewelry piece you are looking for might have been moved or is currently out of stock.
          </p>
          <Link
            href="/shop"
            className="px-8 py-3.5 bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] tracking-[2px] uppercase transition-colors duration-300 hover:bg-[#CFA886]"
          >
            Back to Collection
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  let overriddenDiamondAmount = product?.diamond_net_amount
  if (product && selectedShape && selectedDiamondWeight && Array.isArray(product.diamond_price_matrix)) {
    const match = product.diamond_price_matrix.find(
      (v) => v.shape_id === selectedShape && v.weight === selectedDiamondWeight
    )
    if (match && match.diamond_net_amount !== undefined) {
      overriddenDiamondAmount = match.diamond_net_amount
    }
  }

  let overriddenNetGoldWeight = product?.net_gold_weight
  if (product && selectedSize && Array.isArray(product.size_weight_variants)) {
    const match = product.size_weight_variants.find((v) => v.size === selectedSize)
    if (match && match.net_gold_weight !== undefined) {
      overriddenNetGoldWeight = match.net_gold_weight
    }
  }

  const overriddenProduct = product
    ? {
        ...product,
        karat: selectedKarat || product.karat,
        diamond_net_amount: overriddenDiamondAmount,
        net_gold_weight: overriddenNetGoldWeight,
      }
    : null
  const priceResult = calculateProductPrice(overriddenProduct, rate999)
  const { hasLivePrice, priceVal: displayPriceVal, price: displayPrice } = priceResult

  const monthlyEstimate = Math.max(15, Math.ceil((displayPriceVal || 0) / 12))

  const isOnSale = product.comparePriceVal && product.comparePriceVal > displayPriceVal
  const discountPercent = isOnSale
    ? Math.round(((product.comparePriceVal - displayPriceVal) / product.comparePriceVal) * 100)
    : 0

  const activeVariant =
    product.colour_variants && product.colour_variants.length > 0
      ? product.colour_variants.find((v) => v.colour === selectedColour) || product.colour_variants[0]
      : null

  const activeShape =
    activeVariant && activeVariant.shapes && activeVariant.shapes.length > 0
      ? activeVariant.shapes.find((s) => s.shape_id === selectedShape) || activeVariant.shapes[0]
      : null

  const validImages = activeShape
    ? (activeShape.images || []).filter((img) => img && img.trim() !== '')
    : activeVariant
      ? (activeVariant.images || []).filter((img) => img && img.trim() !== '')
      : product.images
        ? product.images.filter((img) => img && img.trim() !== '')
        : []

  const mediaItems = validImages.map((img) => ({ type: 'image', url: img }))

  const activeVideoUrl = activeShape
    ? activeShape.video_url
    : activeVariant
      ? activeVariant.video_url
      : product.video_url
  if (activeVideoUrl) {
    mediaItems.push({ type: 'video', url: activeVideoUrl })
  }

  const sortedKarats = product.available_karats
    ? [...product.available_karats].sort(
        (a, b) => (parseInt(a.replace(/\D/g, '')) || 0) - (parseInt(b.replace(/\D/g, '')) || 0)
      )
    : []

  const handleTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    if (distance > minSwipeDistance && activeImageIndex < mediaItems.length - 1) {
      setActiveImageIndex((prev) => prev + 1)
    }
    if (distance < -minSwipeDistance && activeImageIndex > 0) {
      setActiveImageIndex((prev) => prev - 1)
    }
  }

  const liveSku = computeManufacturingSku({
    style_number: product.style_number,
    karat: selectedKarat,
    selectedColour: selectedColour,
    category: product.category,
    selectedSize: selectedSize,
    selectedShape: selectedShape,
    selectedDiamondWeight: selectedDiamondWeight,
  })

  const renderSpecificationsContent = (
    <div className="border border-[#E8DFD8] bg-[#FDFCFB] text-xs font-inter divide-y divide-[#E8DFD8]">
      {product.category && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Category</span>
          <span className="text-[#3A2D27] font-medium capitalize">{product.category}</span>
        </div>
      )}

      {(selectedColour || product.metalType || product.metal) && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Metal Finish</span>
          <span className="text-[#3A2D27] font-medium">
            {selectedColour || product.metalType || product.metal}
          </span>
        </div>
      )}
      {(selectedKarat || product.karat) && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Precious Metal Purity</span>
          <span className="text-[#3A2D27] font-medium">{selectedKarat || product.karat}</span>
        </div>
      )}
      {selectedSize && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">US Ring Size</span>
          <span className="text-[#3A2D27] font-medium">US {selectedSize}</span>
        </div>
      )}
      {selectedShape && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Diamond Shape</span>
          <span className="text-[#3A2D27] font-medium capitalize">{selectedShape}</span>
        </div>
      )}
      {selectedDiamondWeight && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Diamond Carat</span>
          <span className="text-[#3A2D27] font-medium">{selectedDiamondWeight}</span>
        </div>
      )}
      {product.setting_style && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Setting Style</span>
          <span className="text-[#3A2D27] font-medium capitalize">{product.setting_style}</span>
        </div>
      )}
      {overriddenNetGoldWeight && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Estimated Metal Weight</span>
          <span className="text-[#3A2D27] font-medium">
            {parseFloat(
              (
                ((selectedDiamondWeight ? parseFloat(selectedDiamondWeight) : 0) +
                  (product.other_diamond_weight || 0)) *
                  0.2 +
                overriddenNetGoldWeight
              ).toFixed(2)
            )}
            g
          </span>
        </div>
      )}
      <div className="grid grid-cols-2 p-3.5">
        <span className="text-[#3A2D27]/60 uppercase tracking-wider">Diamond Quality</span>
        <span className="text-[#3A2D27] font-medium">DEF Color / VS+ Clarity (Lab-Grown)</span>
      </div>
      {hasEngraving === 'Yes' && engravingText && (
        <div className="grid grid-cols-2 p-3.5">
          <span className="text-[#3A2D27]/60 uppercase tracking-wider">Custom Engraving</span>
          <span className="text-[#3A2D27] font-medium">
            {engravingFont} &mdash; &apos;{engravingText}&apos;
          </span>
        </div>
      )}
      <div className="grid grid-cols-2 p-3.5">
        <span className="text-[#3A2D27]/60 uppercase tracking-wider">Grading Certificate</span>
        <span className="text-[#3A2D27] font-medium">IGI &amp; GIA Certified (Laser-Inscribed)</span>
      </div>
    </div>
  )

  const renderShippingContent = (
    <div className="border border-[#E8DFD8] bg-[#F5EFEB]/50 text-xs font-inter p-5 text-[#3A2D27] leading-relaxed space-y-2">
      <p className="font-semibold uppercase tracking-wider text-[11px] text-[#3A2D27]">
        Complimentary Insured FedEx® US Delivery
      </p>
      <p>
        Every order ships complimentary across all 50 US states via insured FedEx® Priority / Express courier. All jewelry deliveries require an adult signature upon arrival for your protection and arrive inside our signature velvet gift box with official IGI/GIA diamond documentation.
      </p>
    </div>
  )

  const renderReturnContent = (
    <div className="border border-[#E8DFD8] bg-[#F5EFEB]/50 text-xs font-inter p-5 text-[#3A2D27] leading-relaxed flex flex-col gap-3">
      <p className="font-semibold uppercase tracking-wider text-[11px] text-[#3A2D27]">
        30-Day Hassle-Free US Returns &amp; Lifetime Warranty
      </p>
      <p>
        Shop with complete confidence. Enjoy a complimentary 30-day return or exchange window on unworn items in original packaging with prepaid insured return labels. Every Blush &amp; Brilliance piece also includes our Lifetime Manufacturing Warranty covering prong tightening, inspection, and professional cleaning.
      </p>
      <Link
        href="/return-refund-policy"
        className="text-[#CFA886] hover:text-[#3A2D27] hover:underline font-medium text-[11px] uppercase tracking-wider self-start mt-1"
      >
        Read full US return &amp; warranty policy &rarr;
      </Link>
    </div>
  )

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#3A2D27]">
      <Navbar />

      <main className="flex-grow">
        {/* Breadcrumbs */}
        <div className="bg-[#FDFCFB] border-b border-[#E8DFD8]">
          <div className="max-w-[1280px] mx-auto px-6 py-3.5 flex items-center gap-2 font-inter text-[11px] text-[#3A2D27]/60 tracking-wider uppercase">
            <Link href="/" className="hover:text-[#CFA886] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 text-[#E8DFD8]" />
            <Link href="/shop" className="hover:text-[#CFA886] transition-colors">
              Fine Jewelry
            </Link>
            <ChevronRight className="w-3 h-3 text-[#E8DFD8]" />
            <span className="text-[#3A2D27] truncate max-w-[240px]">{product.name}</span>
          </div>
        </div>

        {/* Product Details Section */}
        <div className="max-w-[1600px] mx-auto px-6 lg:px-14 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[540px_1fr] gap-8 lg:gap-16">
            {/* LEFT COLUMN: Image Gallery + Desktop Tabs */}
            <div className="flex flex-col">
              <div
                className="w-full lg:max-w-[540px] aspect-square bg-[#F5EFEB] border border-[#E8DFD8] overflow-hidden relative group"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {isOnSale && (
                  <span className="absolute top-4 left-4 z-10 bg-[#CFA886] text-[#211814] font-inter font-semibold text-[10px] tracking-wider uppercase px-3 py-1.5 shadow-sm">
                    {discountPercent}% OFF
                  </span>
                )}
                {mediaItems.length > 0 ? (
                  mediaItems[activeImageIndex]?.type === 'video' ? (
                    <video
                      src={mediaItems[activeImageIndex].url}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <img
                      src={mediaItems[activeImageIndex]?.url || mediaItems[0].url}
                      alt={`${product.name} main view`}
                      className="w-full h-full object-contain transition-all duration-700 ease-out group-hover:scale-105"
                    />
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#F5EFEB]">
                    <span className="text-[#3A2D27]/50 font-inter text-[11px] tracking-wider">
                      NO IMAGE AVAILABLE
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {mediaItems.length > 1 && (
                <div className="flex gap-4 mt-4 overflow-x-auto pb-2 scrollbar-thin lg:max-w-[540px]">
                  {mediaItems.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-[calc((100%-64px)/5)] aspect-square flex-shrink-0 relative overflow-hidden bg-[#FDFCFB] cursor-pointer transition-all duration-300 ${
                        activeImageIndex === idx
                          ? 'border-2 border-[#CFA886] opacity-100'
                          : 'border border-[#E8DFD8] hover:border-[#CFA886]/60 opacity-75 hover:opacity-100'
                      }`}
                      aria-label={`View detail item ${idx + 1}`}
                    >
                      {item.type === 'video' ? (
                        <div className="w-full h-full relative group-hover:opacity-90 transition-opacity">
                          <video
                            src={item.url}
                            preload="metadata"
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                            <svg className="w-8 h-8 text-[#CFA886]" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      ) : (
                        <img
                          src={item.url}
                          alt={`${product.name} thumbnail ${idx + 1}`}
                          className="w-full h-full object-contain"
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* Desktop Detail Tabs */}
              <div className="hidden lg:block mt-8 lg:max-w-[540px]">
                <div className="flex border-b border-[#E8DFD8] mb-4 gap-6">
                  {[
                    { id: 'specifications', label: 'Specifications' },
                    { id: 'shipping', label: 'US Shipping' },
                    { id: 'return', label: 'Returns & Warranty' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDetailTab(tab.id)}
                      className={`pb-3 font-inter text-[11px] font-semibold uppercase tracking-[1.5px] transition-colors border-b-2 -mb-[1px] ${
                        activeDetailTab === tab.id
                          ? 'border-[#CFA886] text-[#3A2D27]'
                          : 'border-transparent text-[#3A2D27]/50 hover:text-[#3A2D27]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                {activeDetailTab === 'specifications' && renderSpecificationsContent}
                {activeDetailTab === 'shipping' && renderShippingContent}
                {activeDetailTab === 'return' && renderReturnContent}
              </div>
            </div>

            {/* RIGHT COLUMN: Luxury Configurator & Purchase Flow */}
            <div className="flex flex-col min-w-0">
              <div className="min-w-0">
                {/* Category & Rating */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[#CFA886] font-inter font-medium text-[11px] tracking-[2.5px] uppercase">
                    {product.category || 'Fine Jewelry'}
                  </span>
                  {reviewsStats.count > 0 && (
                    <div className="flex items-center gap-1">
                      <div className="flex text-[#CFA886]">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.round(reviewsStats.average)
                                ? 'fill-current stroke-current'
                                : 'fill-none stroke-current'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[#3A2D27]/60 font-inter text-[11px] ml-1">
                        ({reviewsStats.count} Review{reviewsStats.count !== 1 ? 's' : ''})
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Name */}
                <h1 className="font-serif text-3xl lg:text-[40px] text-[#3A2D27] font-normal leading-tight mb-3">
                  {product.name}
                </h1>

                {/* Diamond Quality Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5EFEB] border border-[#E8DFD8] mb-5">
                  <Gem className="w-3.5 h-3.5 text-[#CFA886]" />
                  <span className="font-inter text-[10px] font-medium uppercase tracking-[1.4px] text-[#3A2D27]">
                    IGI &amp; GIA Certified &bull; DEF Color / VS+ Clarity
                  </span>
                </div>

                {/* Price + US Monthly Financing Display */}
                <div className="flex items-start justify-between gap-4 mb-2 w-full">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-inter font-semibold text-2xl lg:text-3xl text-[#3A2D27]">
                        {displayPrice}
                      </span>
                      {isOnSale && (
                        <span className="font-inter text-md text-[#3A2D27]/45 line-through">
                          {product.compare_price}
                        </span>
                      )}
                    </div>
                    {displayPriceVal > 0 && (
                      <p className="font-inter text-[12px] text-[#3A2D27]/70 mt-1">
                        or starting at <strong className="text-[#3A2D27]">${monthlyEstimate.toLocaleString('en-US')}/mo</strong> at 0% APR
                      </p>
                    )}
                  </div>
                  {liveSku && (
                    <span className="font-inter text-[11px] uppercase tracking-[1.5px] text-[#3A2D27]/55 shrink-0 mt-1">
                      SKU: {liveSku}
                    </span>
                  )}
                </div>

                {/* Price Breakdown Collapsible */}
                {hasLivePrice && (
                  <div className="mb-4 mt-2">
                    <button
                      onClick={() => setIsBreakdownOpen(!isBreakdownOpen)}
                      className="flex items-center justify-between w-full max-w-md text-[11px] font-inter uppercase tracking-[1.5px] text-[#3A2D27]/80 hover:text-[#CFA886] transition-colors py-1.5 focus:outline-none"
                    >
                      <span>View Metal &amp; Diamond Price Breakdown</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#CFA886] transition-transform duration-200 ${
                          isBreakdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isBreakdownOpen && (
                      <div className="mt-2 max-w-md border border-[#E8DFD8] bg-[#F5EFEB]/50 p-4 text-[12px] font-inter text-[#3A2D27] space-y-2.5">
                        <div className="flex justify-between items-center">
                          <span className="text-[#3A2D27]/70">
                            Gold ({product.net_gold_weight}g &times; {selectedKarat || product.karat || '14K'} Rate $
                            {Math.round(priceResult.karatRate).toLocaleString('en-US')}/g)
                          </span>
                          <span className="font-medium">
                            ${Math.round(priceResult.goldAmount).toLocaleString('en-US')}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#3A2D27]/70">Lab-Grown Diamond</span>
                          <span className="font-medium">
                            ${Math.round(priceResult.diamondAmount).toLocaleString('en-US')}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#3A2D27]/70">Craftsmanship</span>
                          <span className="font-medium">
                            ${Math.round(priceResult.makingAmount).toLocaleString('en-US')}
                          </span>
                        </div>
                        {priceResult.otherAmount > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-[#3A2D27]/70">Other</span>
                            <span className="font-medium">
                              ${Math.round(priceResult.otherAmount).toLocaleString('en-US')}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-center pt-1.5 border-t border-[#E8DFD8]">
                          <span className="text-[#3A2D27] font-medium">Subtotal</span>
                          <span className="font-medium">
                            ${Math.round(priceResult.subtotal).toLocaleString('en-US')}
                          </span>
                        </div>
                        {parseFloat(product.gst_percentage || 0) > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-[#3A2D27]/70">
                              Tax ({parseFloat(product.gst_percentage || 0)}%)
                            </span>
                            <span className="font-medium">
                              ${Math.round(priceResult.gstAmount).toLocaleString('en-US')}
                            </span>
                          </div>
                        )}
                        <div className="w-full h-[1px] bg-[#E8DFD8] my-1" />
                        <div className="flex justify-between items-center font-bold text-[13.5px] text-[#3A2D27] pt-0.5">
                          <span>Total</span>
                          <span>{displayPrice}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Stock Messaging */}
                {(product.stock_quantity ?? product.stock ?? 0) === 0 ? (
                  <div className="mb-5 font-inter font-medium text-[13px] text-[#DC2626]">
                    Currently Out of Stock
                  </div>
                ) : (product.stock_quantity ?? product.stock ?? 0) >= 1 &&
                  (product.stock_quantity ?? product.stock ?? 0) <= 5 ? (
                  <div className="mb-5 font-inter font-medium text-[13px] text-[#B45309]">
                    Only {product.stock_quantity ?? product.stock ?? 0} left ready to ship — order soon
                  </div>
                ) : (
                  <div className="mb-4"></div>
                )}

                <div className="w-full h-[1px] bg-[#E8DFD8] my-5" />

                {/* Description */}
                <p className="text-[#3A2D27]/80 font-inter text-[14px] leading-relaxed mb-7 max-w-2xl">
                  {product.description ||
                    'Indulge in everyday luxury. Meticulously handcrafted by master jewelers, this piece features conflict-free IGI & GIA certified lab-grown diamonds designed for lasting brilliance.'}
                </p>

                {/* CLEAN STEP-BY-STEP US CONFIGURATOR */}
                <div className="space-y-6 mb-8 max-w-xl">
                  {/* 1. Metal Color + Gold Purity Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Metal Swatches */}
                    {((product.colour_variants && product.colour_variants.length > 0) ||
                      (product.colour_options && product.colour_options.length > 0)) && (
                      <div>
                        <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27] mb-3 block">
                          1. Metal Finish: <span className="text-[#CFA886]">{selectedColour}</span>
                        </span>
                        {product.colour_variants && product.colour_variants.length > 0 ? (
                          <div className="flex flex-wrap gap-3">
                            {product.colour_variants.map((variant) => (
                              <button
                                key={variant.colour}
                                type="button"
                                onClick={() => {
                                  setSelectedColour(variant.colour)
                                  if (variant.shapes && variant.shapes.length > 0) {
                                    if (!variant.shapes.some((s) => s.shape_id === selectedShape)) {
                                      setSelectedShape(variant.shapes[0].shape_id)
                                    }
                                  } else {
                                    setSelectedShape(null)
                                  }
                                  setActiveImageIndex(0)
                                }}
                                aria-label={`Select ${variant.colour}`}
                                title={variant.colour}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                  selectedColour === variant.colour
                                    ? 'ring-2 ring-offset-2 ring-[#3A2D27]'
                                    : 'ring-1 ring-offset-1 ring-transparent hover:ring-[#CFA886]'
                                }`}
                              >
                                <span
                                  className="w-full h-full rounded-full border border-black/15"
                                  style={{ backgroundColor: variant.swatch_hex || '#E5E7EB' }}
                                />
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-wrap items-center gap-2.5">
                            {product.colour_options.map((col) => {
                              const hex = product.colour_swatches?.[col]
                              if (hex) {
                                return (
                                  <button
                                    key={col}
                                    type="button"
                                    onClick={() => setSelectedColour(col)}
                                    aria-label={`Select ${col}`}
                                    title={col}
                                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                      selectedColour === col
                                        ? 'ring-2 ring-offset-2 ring-[#3A2D27]'
                                        : 'ring-1 ring-offset-1 ring-transparent hover:ring-[#CFA886]'
                                    }`}
                                  >
                                    <span
                                      className="w-full h-full rounded-full border border-black/15"
                                      style={{ backgroundColor: hex }}
                                    />
                                  </button>
                                )
                              }
                              return (
                                <button
                                  key={col}
                                  type="button"
                                  onClick={() => setSelectedColour(col)}
                                  className={`px-3.5 py-2 rounded-full font-inter font-medium text-[11px] border transition-all duration-300 ${
                                    selectedColour === col
                                      ? 'bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]'
                                      : 'bg-[#FDFCFB] border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]'
                                  }`}
                                >
                                  {col}
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Metal Purity / Karat */}
                    {product.karat && (
                      <div>
                        <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27] mb-3 block">
                          Metal Purity: <span className="text-[#CFA886]">{selectedKarat || product.karat}</span>
                        </span>
                        {product.available_karats && product.available_karats.length > 1 ? (
                          <div ref={karatDropdownRef} className="flex flex-wrap gap-2">
                            {sortedKarats.map((krt) => (
                              <button
                                key={krt}
                                type="button"
                                onClick={() => setSelectedKarat(krt)}
                                className={`px-4 py-2 rounded-sm font-inter text-[11px] font-semibold tracking-wider uppercase border transition-all duration-200 ${
                                  selectedKarat === krt
                                    ? 'bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]'
                                    : 'bg-[#FDFCFB] border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]'
                                }`}
                              >
                                {krt}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="inline-block px-4 py-2 border border-[#E8DFD8] bg-[#F5EFEB]/50 font-inter text-[11px] font-semibold uppercase tracking-wider text-[#3A2D27]">
                            {product.karat} Solid Gold
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 2. Diamond Shape + Carat Weight Row */}
                  {((activeVariant && activeVariant.shapes && activeVariant.shapes.length > 0) ||
                    (product.diamond_price_matrix &&
                      selectedShape &&
                      product.diamond_price_matrix.filter((v) => v.shape_id === selectedShape).length > 0)) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#E8DFD8]/70">
                      {/* Diamond Shape */}
                      {activeVariant && activeVariant.shapes && activeVariant.shapes.length > 0 && (
                        <div>
                          <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27] mb-3 block">
                            2. Diamond Cut:{' '}
                            <span className="text-[#CFA886] capitalize">{selectedShape || ''}</span>
                          </span>
                          <div className="flex flex-wrap gap-2.5">
                            {activeVariant.shapes.map((shapeItem) => (
                              <button
                                key={shapeItem.shape_id}
                                type="button"
                                onClick={() => {
                                  setSelectedShape(shapeItem.shape_id)
                                  setActiveImageIndex(0)
                                }}
                                title={shapeItem.shape_id.charAt(0).toUpperCase() + shapeItem.shape_id.slice(1)}
                                className={`w-10 h-10 rounded-md border flex items-center justify-center transition-all duration-200 ${
                                  selectedShape === shapeItem.shape_id
                                    ? 'border-[#CFA886] bg-[#F5EFEB] text-[#CFA886]'
                                    : 'border-[#E8DFD8] bg-[#FDFCFB] text-[#3A2D27] hover:border-[#CFA886]'
                                }`}
                              >
                                <StoneShapeIcon
                                  shapeId={shapeItem.shape_id}
                                  className="w-7 h-7"
                                  strokeWidth={selectedShape === shapeItem.shape_id ? 1 : 0.75}
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Carat Weight */}
                      {product.diamond_price_matrix &&
                        selectedShape &&
                        product.diamond_price_matrix.filter((v) => v.shape_id === selectedShape).length > 0 && (
                          <div>
                            <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27] mb-3 block">
                              Diamond Carat:{' '}
                              <span className="text-[#CFA886]">{selectedDiamondWeight || ''}</span>
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {product.diamond_price_matrix
                                .filter((v) => v.shape_id === selectedShape)
                                .map((v) => (
                                  <button
                                    key={v.weight}
                                    type="button"
                                    onClick={() => setSelectedDiamondWeight(v.weight)}
                                    className={`min-w-[46px] h-9 px-3 rounded-full flex items-center justify-center font-inter text-[11px] font-medium border transition-all duration-200 ${
                                      selectedDiamondWeight === v.weight
                                        ? 'bg-[#3A2D27] border-[#3A2D27] text-[#FDFCFB]'
                                        : 'bg-[#FDFCFB] border-[#E8DFD8] text-[#3A2D27] hover:border-[#CFA886]'
                                    }`}
                                  >
                                    {v.weight}
                                  </button>
                                ))}
                            </div>
                          </div>
                        )}
                    </div>
                  )}

                  {/* 3. US Ring Size + Complimentary Engraving */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#E8DFD8]/70">
                    {/* US Ring Size */}
                    {product.size_options && product.size_options.length > 0 && (
                      <div>
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27]">
                            3. US Ring Size
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsSizeGuideOpen(true)}
                            className="inline-flex items-center gap-1 font-inter text-[11px] text-[#CFA886] hover:text-[#3A2D27] hover:underline uppercase tracking-wider"
                          >
                            <Ruler className="w-3.5 h-3.5" />
                            <span>Find My Size</span>
                          </button>
                        </div>
                        <div ref={sizeDropdownRef} className="px-4 py-2.5 border border-[#E8DFD8] bg-[#FDFCFB] relative">
                          <button
                            type="button"
                            onClick={() => setIsSizeOpen(!isSizeOpen)}
                            className="flex items-center justify-between w-full text-[11px] font-inter uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#CFA886] transition-colors py-1 focus:outline-none"
                          >
                            <span>SIZE: {selectedSize ? `US ${selectedSize}` : 'CHOOSE A SIZE'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 text-[#CFA886] transition-transform duration-200 ${
                                isSizeOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isSizeOpen && (
                            <div className="absolute top-full left-0 mt-1 w-full bg-[#FDFCFB] border border-[#E8DFD8] shadow-lg z-20 flex flex-col py-1.5 max-h-56 overflow-y-auto">
                              {product.size_options.map((sz) => (
                                <button
                                  key={sz}
                                  type="button"
                                  onClick={() => {
                                    setSelectedSize(sz)
                                    setIsSizeOpen(false)
                                  }}
                                  className={`text-left text-[12px] font-inter transition-colors focus:outline-none px-4 py-1.5 ${
                                    selectedSize === sz
                                      ? 'text-[#CFA886] font-semibold bg-[#F5EFEB]'
                                      : 'text-[#3A2D27] hover:text-[#CFA886] hover:bg-[#F5EFEB]/50'
                                  }`}
                                >
                                  US {sz}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Complimentary Engraving */}
                    <div className="self-end w-full">
                      <span className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27] mb-2.5 block">
                        Complimentary Personalization
                      </span>
                      <div
                        ref={engravingDropdownRef}
                        className="px-4 py-2.5 border border-[#E8DFD8] bg-[#FDFCFB] relative"
                      >
                        <div className="flex items-center justify-between w-full py-1">
                          <label
                            htmlFor="engravingCheckbox"
                            className="cursor-pointer font-inter font-medium text-[11px] tracking-[1.5px] uppercase text-[#3A2D27]"
                          >
                            {confirmedEngraving && engravingText
                              ? `Engraving: "${engravingText}"`
                              : 'Add Free Engraving'}
                          </label>
                          <input
                            type="checkbox"
                            id="engravingCheckbox"
                            checked={hasEngraving === 'Yes'}
                            onChange={(e) => {
                              setHasEngraving(e.target.checked ? 'Yes' : 'No')
                              setIsEngravingOpen(e.target.checked)
                              if (!e.target.checked) {
                                setEngravingText('')
                                setEngravingFont('Garamond')
                                setConfirmedEngraving(false)
                              }
                            }}
                            className="accent-[#3A2D27]"
                          />
                        </div>

                        {hasEngraving === 'Yes' && isEngravingOpen && (
                          <div className="absolute top-full left-0 mt-1 w-full bg-[#FDFCFB] border border-[#E8DFD8] shadow-lg z-20 flex flex-col p-4 space-y-4">
                            <div>
                              <label className="block font-inter font-medium text-[11px] tracking-wider uppercase text-[#3A2D27] mb-2">
                                Select Font
                              </label>
                              <div className="relative">
                                <select
                                  value={engravingFont}
                                  onChange={(e) => setEngravingFont(e.target.value)}
                                  className="w-full h-10 border border-[#E8DFD8] bg-white rounded-none focus:outline-none focus:border-[#CFA886] px-3 font-inter text-[13px] text-[#3A2D27] appearance-none"
                                >
                                  <option value="Garamond">Garamond (Classic Script)</option>
                                  <option value="Helvetica">Helvetica (Modern Sans)</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#3A2D27]">
                                  <ChevronDown className="w-4 h-4 text-[#888]" />
                                </div>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between items-end mb-2">
                                <label className="block font-inter font-medium text-[11px] tracking-wider uppercase text-[#3A2D27]">
                                  Engraving Text
                                </label>
                                <span
                                  className={`font-inter text-[11px] ${
                                    engravingText.length >= 20 ? 'text-[#DC2626]' : 'text-[#888]'
                                  }`}
                                >
                                  {engravingText.length}/20
                                </span>
                              </div>
                              <input
                                type="text"
                                value={engravingText}
                                onChange={(e) => {
                                  if (e.target.value.length <= 20) {
                                    setEngravingText(e.target.value)
                                  }
                                }}
                                placeholder="e.g. Always & Forever"
                                className="w-full h-10 border border-[#E8DFD8] bg-white rounded-none focus:outline-none focus:border-[#CFA886] px-3 font-inter text-[13px] text-[#3A2D27]"
                              />
                            </div>

                            {engravingText && (
                              <div className="pt-3 border-t border-[#E8DFD8] text-center">
                                <p className="font-inter text-[10px] uppercase tracking-wider text-[#888] mb-2">
                                  Live Preview
                                </p>
                                <div
                                  className="text-[#3A2D27] py-2 px-4 bg-[#F5EFEB] border border-[#E8DFD8] inline-block min-w-[180px]"
                                  style={{
                                    fontFamily:
                                      engravingFont === 'Garamond'
                                        ? "'Cormorant Garamond', serif"
                                        : 'Helvetica, Arial, sans-serif',
                                    fontSize: engravingFont === 'Garamond' ? '22px' : '16px',
                                    fontStyle: engravingFont === 'Garamond' ? 'italic' : 'normal',
                                  }}
                                >
                                  {engravingText}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmedEngraving(true)
                                    setIsEngravingOpen(false)
                                  }}
                                  className="w-full h-10 mt-3 bg-[#3A2D27] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[2px] uppercase hover:bg-[#CFA886] hover:text-[#211814] transition-colors"
                                >
                                  Confirm Engraving
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quantity & Main CTA Stack */}
                <div className="flex flex-wrap gap-3 sm:gap-4 mb-6 max-w-xl">
                  <div className="flex gap-3 sm:gap-4 flex-shrink-0 w-full sm:w-auto">
                    <div className="flex items-center border border-[#E8DFD8] bg-[#FDFCFB] h-[52px] flex-1 sm:flex-none">
                      <button
                        type="button"
                        onClick={decreaseQty}
                        className="w-12 h-full flex items-center justify-center hover:bg-[#F5EFEB] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5 text-[#3A2D27]" />
                      </button>
                      <span className="flex-1 sm:w-10 text-center font-inter text-sm font-medium">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={increaseQty}
                        className="w-12 h-full flex items-center justify-center hover:bg-[#F5EFEB] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#3A2D27]" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={toggleWishlist}
                      className={`w-[52px] h-[52px] flex-shrink-0 border flex items-center justify-center transition-all duration-300 ${
                        isWishlisted
                          ? 'bg-[#CFA886] border-[#CFA886] hover:bg-[#CFA886]/90'
                          : 'bg-[#FDFCFB] border-[#E8DFD8] hover:border-[#CFA886]'
                      }`}
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors duration-300 ${
                          isWishlisted ? 'fill-[#3A2D27] stroke-[#3A2D27]' : 'stroke-[#3A2D27] fill-none'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex gap-3 sm:gap-4 flex-1 min-w-[200px]">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      disabled={
                        cartStatus.startsWith('ADDED') ||
                        (product.stock_quantity ?? product.stock ?? 0) === 0
                      }
                      className={`flex-1 h-[52px] font-inter font-medium text-[11px] lg:text-[12px] tracking-[1.5px] uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                        (product.stock_quantity ?? product.stock ?? 0) === 0
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-[#3A2D27] text-[#FDFCFB] hover:bg-[#211814] active:scale-[0.99]'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4 hidden sm:block" />
                      <span className="truncate">
                        {(product.stock_quantity ?? product.stock ?? 0) === 0 ? 'Out of Stock' : cartStatus}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleBuyNow}
                      disabled={(product.stock_quantity ?? product.stock ?? 0) === 0}
                      className={`flex-1 h-[52px] font-inter font-semibold text-[11px] lg:text-[12px] tracking-[1.5px] uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                        (product.stock_quantity ?? product.stock ?? 0) === 0
                          ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                          : 'bg-[#CFA886] text-[#211814] hover:bg-[#3A2D27] hover:text-[#FDFCFB] active:scale-[0.99]'
                      }`}
                    >
                      <span className="truncate">Buy Now</span>
                    </button>
                  </div>
                </div>

                {/* US ZIP FedEx Delivery Estimator */}
                <div className="border border-[#E8DFD8] bg-[#F5EFEB]/55 p-4 mb-6 max-w-xl">
                  <div className="flex items-center justify-between mb-2.5">
                    <h3 className="font-inter font-semibold text-[11px] tracking-[1.5px] uppercase text-[#3A2D27]">
                      Estimate Insured US Delivery
                    </h3>
                    <span className="font-inter text-[10px] uppercase tracking-wider text-[#CFA886] font-semibold">
                      FedEx® Priority
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength="5"
                      placeholder="Enter 5-digit US ZIP code (e.g. 10001)"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ''))}
                      className="flex-1 w-0 h-10 border border-[#E8DFD8] bg-[#FDFCFB] px-3 font-inter text-[13px] text-[#3A2D27] focus:outline-none focus:border-[#CFA886]"
                    />
                    <button
                      type="button"
                      onClick={checkDelivery}
                      disabled={isCheckingDelivery || zipCode.length !== 5}
                      className="flex-shrink-0 h-10 px-5 bg-[#3A2D27] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.2px] uppercase hover:bg-[#CFA886] hover:text-[#211814] transition-colors disabled:bg-[#3A2D27]/25 disabled:cursor-not-allowed"
                    >
                      {isCheckingDelivery ? 'Checking...' : 'Check'}
                    </button>
                  </div>
                  {deliveryInfo && deliveryInfo.success && (
                    <div className="text-[#166534] font-inter text-[12px] mt-2.5">
                      <p className="font-medium">
                        &#10003; Complimentary Insured FedEx® Delivery to US ZIP {deliveryInfo.zip}
                      </p>
                      <p className="mt-0.5 text-[#3A2D27]">
                        Estimated arrival by <strong>{deliveryInfo.date}</strong> (Adult signature required)
                      </p>
                    </div>
                  )}
                  {deliveryInfo && deliveryInfo.error && (
                    <div className="text-[#DC2626] font-inter text-[12px] mt-2">{deliveryInfo.error}</div>
                  )}
                </div>

                {/* Trust Services Trio */}
                <div className="grid grid-cols-3 gap-4 border-t border-b border-[#E8DFD8] py-4 mb-4 text-center bg-[#FDFCFB] max-w-xl">
                  <div className="flex flex-col items-center p-1">
                    <Truck className="w-5 h-5 text-[#CFA886] mb-1.5 stroke-[1.5]" />
                    <span className="font-inter font-medium text-[10px] tracking-wider uppercase text-[#3A2D27]">
                      Free Insured US Shipping
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-1">
                    <ShieldCheck className="w-5 h-5 text-[#CFA886] mb-1.5 stroke-[1.5]" />
                    <span className="font-inter font-medium text-[10px] tracking-wider uppercase text-[#3A2D27]">
                      IGI &amp; GIA Certified
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-1">
                    <RefreshCw className="w-5 h-5 text-[#CFA886] mb-1.5 stroke-[1.5]" />
                    <span className="font-inter font-medium text-[10px] tracking-wider uppercase text-[#3A2D27]">
                      Free 30-Day Returns
                    </span>
                  </div>
                </div>
              </div>

              {/* Mobile Accordions (hidden on lg+) */}
              <div className="lg:hidden space-y-4 mt-4">
                <div>
                  <button
                    type="button"
                    onClick={() => setIsSpecificationsOpen(!isSpecificationsOpen)}
                    className="flex items-center justify-between text-[12px] font-inter font-medium uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#CFA886] transition-colors py-2 w-full text-left border-b border-[#E8DFD8]"
                  >
                    <span>Specifications</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#CFA886] transition-transform duration-200 ${
                        isSpecificationsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isSpecificationsOpen && <div className="mt-3">{renderSpecificationsContent}</div>}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setIsShippingOpen(!isShippingOpen)}
                    className="flex items-center justify-between text-[12px] font-inter font-medium uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#CFA886] transition-colors py-2 w-full text-left border-b border-[#E8DFD8]"
                  >
                    <span>US Shipping &amp; Delivery</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#CFA886] transition-transform duration-200 ${
                        isShippingOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isShippingOpen && <div className="mt-3">{renderShippingContent}</div>}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setIsReturnOpen(!isReturnOpen)}
                    className="flex items-center justify-between text-[12px] font-inter font-medium uppercase tracking-[1.5px] text-[#3A2D27] hover:text-[#CFA886] transition-colors py-2 w-full text-left border-b border-[#E8DFD8]"
                  >
                    <span>30-Day Returns &amp; Warranty</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#CFA886] transition-transform duration-200 ${
                        isReturnOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isReturnOpen && <div className="mt-3">{renderReturnContent}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>

        {product && <ReviewSection productId={product.id} />}
      </main>

      {/* Inline Find My Ring Size Modal */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#3A2D27]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            className="bg-[#FDFCFB] border border-[#E8DFD8] rounded-lg shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-[#3A2D27]/60 hover:text-[#3A2D27]"
              aria-label="Close size guide"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-inter text-[10px] font-semibold uppercase tracking-[2px] text-[#CFA886] block mb-1">
              US Standard Sizing
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#3A2D27] mb-2">Find Your Ring Size</h2>
            <p className="font-inter text-xs text-[#3A2D27]/75 leading-relaxed mb-5">
              Measure the inside diameter of a ring that fits well, or wrap a strip of paper around your finger and match it to the chart below. When in doubt, size up.
            </p>

            <div className="border border-[#E8DFD8] rounded overflow-hidden mb-5">
              <table className="w-full text-left font-inter text-xs border-collapse">
                <thead>
                  <tr className="bg-[#3A2D27] text-[#FDFCFB]">
                    <th className="py-2.5 px-4 font-medium">US Size</th>
                    <th className="py-2.5 px-4 font-medium">Diameter</th>
                    <th className="py-2.5 px-4 font-medium">Circumference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DFD8]">
                  {US_SIZE_CHART_ROWS.map((row, i) => (
                    <tr key={row.size} className={i % 2 === 0 ? 'bg-[#FDFCFB]' : 'bg-[#F5EFEB]/60'}>
                      <td className="py-2 px-4 font-semibold text-[#3A2D27]">{row.size}</td>
                      <td className="py-2 px-4 text-[#3A2D27]/80">{row.diameter}</td>
                      <td className="py-2 px-4 text-[#3A2D27]/80">{row.circ}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Link
                href="/size-guide"
                className="font-inter text-[11px] font-semibold uppercase tracking-wider text-[#CFA886] hover:text-[#3A2D27] hover:underline"
              >
                Open Full Size &amp; Bracelet Guide &rarr;
              </Link>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="px-5 py-2.5 bg-[#3A2D27] text-[#FDFCFB] font-inter text-[11px] uppercase tracking-widest hover:bg-[#CFA886] hover:text-[#211814] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
