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
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Minus,
  Plus,
  Ruler,
  X,
  Gem,
  Check,
  Award,
  Maximize2,
  PackageCheck,
  ArrowRight,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProductCard from '@/components/shop/ProductCard'
import { useCart } from '@/lib/CartContext'
import { supabase, mapSupabaseProduct } from '@/lib/supabase'
import { sampleProducts } from '@/lib/products'
import ReviewSection from '@/components/product/ReviewSection'
import { calculateProductPrice, formatUSD } from '@/lib/priceUtils'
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

const INCLUDED_DOSSIER_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Official IGI / GIA Certificate',
    note: 'Independent grading dossier matching the laser inscription on your diamond girdle.',
  },
  {
    icon: PackageCheck,
    title: 'Velvet Presentation Ring Box',
    note: 'Hand-finished collector box and travel suede pouch prepared for gifting.',
  },
  {
    icon: Truck,
    title: 'Insured FedEx® Priority Delivery',
    note: 'Complimentary full-value transit coverage with mandatory adult signature.',
  },
  {
    icon: Award,
    title: 'Lifetime Atelier Care',
    note: 'Complimentary prong inspection, ultrasonic cleaning, and structural warranty.',
  },
]

export default function ProductDetailPage() {
  const { slug } = useParams()
  const router = useRouter()
  const { addToCart, buyNow } = useCart()

  const [product, setProduct] = useState(null)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [rate999, setRate999] = useState(null)
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false)
  const [isSizeOpen, setIsSizeOpen] = useState(false)
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)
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
  const [justAddedToBag, setJustAddedToBag] = useState(false)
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
  const engravingDropdownRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (sizeDropdownRef.current && !sizeDropdownRef.current.contains(event.target)) {
        setIsSizeOpen(false)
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

  // Fetch product, gold rate & related pieces
  useEffect(() => {
    if (!slug) return
    let isMounted = true

    async function fetchProductAndGoldRate() {
      try {
        setLoading(true)
        setActiveImageIndex(0)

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
        if (!isMounted) return

        if (!rateRes.error && rateRes.data) {
          setRate999(rateRes.data.rate_999)
        }

        const { data, error } = productRes
        let resolvedProduct = null

        if (error || !data) {
          const fallbackProduct = sampleProducts.find((p) => p.slug === slug)
          if (fallbackProduct) {
            resolvedProduct = fallbackProduct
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
          resolvedProduct = mapped
          setProduct(mapped)
          setSelectedSize(mapped.size_options?.[0] || null)
          const mappedColour = mapped.colour_variants?.[0]?.colour || mapped.colour_options?.[0] || null
          setSelectedColour(mappedColour)
          if (mapped.colour_variants?.[0]?.shapes?.length > 0) {
            setSelectedShape(mapped.colour_variants[0].shapes[0].shape_id)
          }
          setSelectedKarat(mapped.karat || null)
        }

        // Fetch related pieces (same category prioritized, filled up to 4 active products)
        if (resolvedProduct) {
          const { data: candidates } = await supabase
            .from('products')
            .select('*')
            .eq('is_active', true)
            .neq('slug', slug)
            .order('is_featured', { ascending: false })
            .limit(12)

          if (isMounted && Array.isArray(candidates)) {
            const mappedCandidates = candidates.map(mapSupabaseProduct)
            const targetCat = String(resolvedProduct.category || '').toLowerCase().trim()
            const sameCategory = mappedCandidates.filter(
              (c) => String(c.category || '').toLowerCase().trim() === targetCat
            )
            const others = mappedCandidates.filter(
              (c) => String(c.category || '').toLowerCase().trim() !== targetCat
            )
            setRelatedProducts([...sameCategory, ...others].slice(0, 4))
          }
        }
      } catch (err) {
        console.error('[ProductDetail] Unexpected fetch error:', err)
        const fallbackProduct = sampleProducts.find((p) => p.slug === slug)
        if (fallbackProduct && isMounted) {
          setProduct(fallbackProduct)
          setSelectedSize(fallbackProduct.size_options?.[0] || null)
          const fallbackColour =
            fallbackProduct.colour_variants?.[0]?.colour || fallbackProduct.colour_options?.[0] || null
          setSelectedColour(fallbackColour)
          if (fallbackProduct.colour_variants?.[0]?.shapes?.length > 0) {
            setSelectedShape(fallbackProduct.colour_variants[0].shapes[0].shape_id)
          }
          setSelectedKarat(fallbackProduct.karat || null)
        } else if (isMounted) {
          setProduct(null)
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchProductAndGoldRate()
    return () => {
      isMounted = false
    }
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
      } catch {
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
    setJustAddedToBag(true)
    setTimeout(() => {
      setJustAddedToBag(false)
    }, 2200)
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
      <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#161210]">
        <Navbar />
        <div className="flex-grow flex items-center justify-center min-h-[60vh]">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-11 h-11 border-2 border-[#C9A47B]/25 border-t-[#182C25] rounded-full animate-spin" />
            <p className="font-inter text-[11px] tracking-[2px] text-[#5C4E47] uppercase">
              Preparing Piece Details...
            </p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#161210]">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
          <h1 className="font-cormorant text-4xl sm:text-5xl mb-3 text-[#161210]">
            Design Not Found
          </h1>
          <p className="text-[#5C4E47] mb-7 max-w-md text-sm leading-relaxed font-inter">
            The fine jewelry piece you requested may have moved or is currently unavailable.
          </p>
          <Link
            href="/shop"
            className="px-8 py-3.5 bg-[#182C25] text-[#FDFCFB] font-inter text-[11px] tracking-[2px] uppercase transition-colors duration-300 hover:bg-[#161210]"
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

  const overriddenProduct = {
    ...product,
    karat: selectedKarat || product.karat,
    diamond_net_amount: overriddenDiamondAmount,
    net_gold_weight: overriddenNetGoldWeight,
  }
  const priceResult = calculateProductPrice(overriddenProduct, rate999)
  const { hasLivePrice, priceVal: displayPriceVal, price: displayPrice } = priceResult

  const monthlyEstimate = Math.max(15, Math.ceil((displayPriceVal || 0) / 12))
  const isOnSale = product.comparePriceVal && product.comparePriceVal > displayPriceVal
  const savingsUsd = isOnSale ? product.comparePriceVal - displayPriceVal : 0
  const discountPercent = isOnSale
    ? Math.round((savingsUsd / product.comparePriceVal) * 100)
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
        (a, b) => (parseInt(a.replace(/\D/g, ''), 10) || 0) - (parseInt(b.replace(/\D/g, ''), 10) || 0)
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

  const handlePrevMedia = () => {
    if (mediaItems.length <= 1) return
    setActiveImageIndex((prev) => (prev === 0 ? mediaItems.length - 1 : prev - 1))
  }

  const handleNextMedia = () => {
    if (mediaItems.length <= 1) return
    setActiveImageIndex((prev) => (prev === mediaItems.length - 1 ? 0 : prev + 1))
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

  const stockCount = product.stock_quantity ?? product.stock
  const isOutOfStock = stockCount === 0
  const isLowStock = stockCount !== undefined && stockCount !== null && stockCount >= 1 && stockCount <= 5

  const renderSpecificationsContent = (
    <div className="border border-[#E2D6C8] bg-[#FDFCFB] text-[12.5px] font-inter divide-y divide-[#EFE8DF]">
      {product.category && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Category</span>
          <span className="text-[#161210] font-medium capitalize">{product.category}</span>
        </div>
      )}
      {(selectedColour || product.metalType || product.metal) && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Metal Finish</span>
          <span className="text-[#161210] font-medium">
            {selectedColour || product.metalType || product.metal}
          </span>
        </div>
      )}
      {(selectedKarat || product.karat) && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Metal Purity</span>
          <span className="text-[#161210] font-medium">{selectedKarat || product.karat}</span>
        </div>
      )}
      {selectedSize && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">US Ring Size</span>
          <span className="text-[#161210] font-medium">US {selectedSize}</span>
        </div>
      )}
      {selectedShape && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Diamond Cut</span>
          <span className="text-[#161210] font-medium capitalize">{selectedShape}</span>
        </div>
      )}
      {selectedDiamondWeight && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Diamond Carat</span>
          <span className="text-[#161210] font-medium">{selectedDiamondWeight}</span>
        </div>
      )}
      {product.setting_style && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Setting Style</span>
          <span className="text-[#161210] font-medium capitalize">{product.setting_style}</span>
        </div>
      )}
      {overriddenNetGoldWeight && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Est. Metal Weight</span>
          <span className="text-[#161210] font-medium">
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
      <div className="grid grid-cols-2 px-4 py-3">
        <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Diamond Grade</span>
        <span className="text-[#161210] font-medium">DEF Color / VS+ Clarity (Lab-Grown)</span>
      </div>
      {hasEngraving === 'Yes' && engravingText && (
        <div className="grid grid-cols-2 px-4 py-3">
          <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Engraving</span>
          <span className="text-[#161210] font-medium">
            {engravingFont} &mdash; &apos;{engravingText}&apos;
          </span>
        </div>
      )}
      <div className="grid grid-cols-2 px-4 py-3">
        <span className="text-[#6E6059] uppercase tracking-[1.2px] text-[10.5px]">Certification</span>
        <span className="text-[#182C25] font-medium">IGI &amp; GIA Laser-Inscribed</span>
      </div>
    </div>
  )

  const renderShippingContent = (
    <div className="border border-[#E2D6C8] bg-[#FDFCFB] text-[13px] font-inter p-6 text-[#3A2D27] leading-[1.7] space-y-3">
      <p className="font-semibold uppercase tracking-[1.5px] text-[11px] text-[#182C25]">
        Complimentary Insured FedEx® US Delivery
      </p>
      <p>
        Standard insured courier delivery across all 50 US states is complimentary on every order (4–6 business days). Overnight express priority delivery ($25 USD) is available at checkout. All parcels carry full transit insurance and require an adult signature upon arrival.
      </p>
      <Link
        href="/shipping-warranty"
        className="inline-flex items-center gap-1.5 text-[#182C25] hover:text-[#9A744D] font-medium text-[11px] uppercase tracking-[1.4px] pt-1"
      >
        Explore Shipping &amp; Protection Details <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  )

  const renderReturnContent = (
    <div className="border border-[#E2D6C8] bg-[#FDFCFB] text-[13px] font-inter p-6 text-[#3A2D27] leading-[1.7] space-y-3">
      <p className="font-semibold uppercase tracking-[1.5px] text-[11px] text-[#182C25]">
        30-Day Easy Returns &amp; Lifetime Warranty
      </p>
      <p>
        Enjoy a full 30-day return or exchange window on unworn items in original packaging with prepaid insured US return shipping. Every Blush &amp; Brilliance piece also carries our Lifetime Manufacturing Warranty covering prong tightening, stone security checks, and studio polishing.
      </p>
      <Link
        href="/return-refund-policy"
        className="inline-flex items-center gap-1.5 text-[#182C25] hover:text-[#9A744D] font-medium text-[11px] uppercase tracking-[1.4px] pt-1"
      >
        Read Return &amp; Warranty Policy <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </div>
  )

  const currentMedia = mediaItems[activeImageIndex] || mediaItems[0]

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFB] text-[#161210] overflow-x-clip">
      <Navbar />

      <main className="flex-grow min-w-0">
        {/* Full-Width Fluid Breadcrumb Ribbon */}
        <div className="bg-[#F7F3EE] border-b border-[#E2D6C8] overflow-hidden">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1 sm:flex-initial font-inter text-[10.5px] sm:text-[11px] text-[#5C4E47] tracking-[1px] sm:tracking-[1.3px] uppercase overflow-hidden"
            >
              <Link href="/" className="shrink-0 whitespace-nowrap hover:text-[#182C25] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-[#9A744D] shrink-0" />
              <Link href="/shop" className="shrink-0 whitespace-nowrap hover:text-[#182C25] transition-colors">
                Fine Jewelry
              </Link>
              {product.category && (
                <>
                  <ChevronRight className="w-3 h-3 text-[#9A744D] shrink-0" />
                  <Link
                    href={`/shop?category=${String(product.category).toLowerCase()}`}
                    className="shrink-0 whitespace-nowrap hover:text-[#182C25] transition-colors"
                  >
                    {product.category}
                  </Link>
                </>
              )}
              <ChevronRight className="w-3 h-3 text-[#9A744D] shrink-0" />
              <span className="text-[#161210] font-medium truncate min-w-0 flex-1 sm:flex-initial sm:max-w-md">
                {product.name}
              </span>
            </nav>

            {liveSku && (
              <span className="hidden sm:inline shrink-0 font-inter text-[10.5px] uppercase tracking-[1.4px] text-[#6E6059]">
                Reference SKU: {liveSku}
              </span>
            )}
          </div>
        </div>

        {/* Full-Width Product Stage (Option 1: Sticky Vertical-Rail Gallery + Atelier Emerald Configurator) */}
        <section className="w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-9 lg:py-12">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
            {/* LEFT COLUMN (7 cols): Sticky Vertical-Rail Boutique Gallery */}
            <div className="lg:col-span-7 lg:sticky lg:top-24 min-w-0">
              <div className="flex flex-col-reverse sm:flex-row gap-3.5 xl:gap-4 items-stretch">
                {/* Vertical Thumbnail Rail (horizontal on tiny phones, vertical on sm+) */}
                {mediaItems.length > 1 && (
                  <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-y-auto no-scrollbar sm:w-20 xl:w-24 sm:max-h-[580px] shrink-0">
                    {mediaItems.map((item, idx) => {
                      const isActive = activeImageIndex === idx
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`View gallery item ${idx + 1}`}
                          className={`w-16 h-16 sm:w-full sm:h-20 xl:h-24 shrink-0 relative overflow-hidden bg-[#F7F3EE] transition-all duration-200 ${
                            isActive
                              ? 'border-2 border-[#182C25] shadow-sm opacity-100'
                              : 'border border-[#DFD3C3] hover:border-[#C9A47B] opacity-75 hover:opacity-100'
                          }`}
                        >
                          {item.type === 'video' ? (
                            <div className="w-full h-full relative">
                              <video
                                src={item.url}
                                preload="metadata"
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                <svg className="w-6 h-6 text-[#D6B48F]" fill="currentColor" viewBox="0 0 24 24">
                                  <path d="M8 5v14l11-7z" />
                                </svg>
                              </div>
                            </div>
                          ) : (
                            <img
                              src={item.url}
                              alt={`${product.name} view ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}

                {/* Main Studio / Video Stage */}
                <div
                  className="flex-1 aspect-square sm:aspect-[5/4] xl:aspect-square max-h-[640px] bg-[#F7F3EE] border border-[#E2D6C8] overflow-hidden relative group select-none"
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {/* Top-Left Sale / Certified Badge */}
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                    {isOnSale && (
                      <span className="bg-[#182C25] text-[#D6B48F] border border-[#C9A47B]/40 font-inter font-semibold text-[10px] tracking-[1.6px] uppercase px-3 py-1.5 shadow-sm">
                        Save {discountPercent}%
                      </span>
                    )}
                    {mediaItems.length > 1 && (
                      <span className="bg-[#FDFCFB]/90 backdrop-blur-sm border border-[#E2D6C8] text-[#3A2D27] font-inter text-[10px] tracking-[1.4px] uppercase px-2.5 py-1.5">
                        {activeImageIndex + 1} / {mediaItems.length}
                      </span>
                    )}
                  </div>

                  {/* Top-Right Zoom / Fullscreen Button */}
                  {currentMedia?.type === 'image' && (
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      aria-label="Inspect full-screen image"
                      className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#FDFCFB]/90 backdrop-blur-sm border border-[#E2D6C8] hover:border-[#182C25] text-[#161210] flex items-center justify-center transition-colors shadow-sm"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  )}

                  {/* Prev/Next Overlay Buttons */}
                  {mediaItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrevMedia}
                        aria-label="Previous image"
                        className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#FDFCFB]/90 backdrop-blur-sm border border-[#E2D6C8] hover:bg-[#182C25] hover:border-[#182C25] hover:text-[#FDFCFB] text-[#161210] items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMedia}
                        aria-label="Next image"
                        className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#FDFCFB]/90 backdrop-blur-sm border border-[#E2D6C8] hover:bg-[#182C25] hover:border-[#182C25] hover:text-[#FDFCFB] text-[#161210] items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  {mediaItems.length > 0 ? (
                    currentMedia?.type === 'video' ? (
                      <video
                        src={currentMedia.url}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <img
                        src={currentMedia.url}
                        alt={`${product.name} primary gallery`}
                        onClick={() => setIsLightboxOpen(true)}
                        className="w-full h-full object-contain cursor-zoom-in transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    )
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#F7F3EE]">
                      <span className="text-[#6E6059] font-inter text-[11px] tracking-[1.6px] uppercase">
                        Studio Imagery Coming Soon
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Trust Concierge Trio Beneath Gallery */}
              <div className="hidden lg:grid grid-cols-3 gap-3 mt-5">
                <div className="bg-[#EFE8DF] border border-[#DFD3C3] px-4 py-3.5 flex items-center gap-3">
                  <Truck className="w-4 h-4 text-[#182C25] shrink-0 stroke-[1.6]" />
                  <div>
                    <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1px] text-[#161210]">
                      Free US FedEx®
                    </p>
                    <p className="font-inter font-light text-[11px] text-[#5C4E47]">
                      Insured &amp; tracked
                    </p>
                  </div>
                </div>
                <div className="bg-[#EFE8DF] border border-[#DFD3C3] px-4 py-3.5 flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#182C25] shrink-0 stroke-[1.6]" />
                  <div>
                    <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1px] text-[#161210]">
                      IGI &amp; GIA Certified
                    </p>
                    <p className="font-inter font-light text-[11px] text-[#5C4E47]">
                      Laser girdle inscribed
                    </p>
                  </div>
                </div>
                <div className="bg-[#EFE8DF] border border-[#DFD3C3] px-4 py-3.5 flex items-center gap-3">
                  <RefreshCw className="w-4 h-4 text-[#182C25] shrink-0 stroke-[1.6]" />
                  <div>
                    <p className="font-inter text-[10.5px] font-semibold uppercase tracking-[1px] text-[#161210]">
                      30-Day Returns
                    </p>
                    <p className="font-inter font-light text-[11px] text-[#5C4E47]">
                      Lifetime warranty
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN (5 cols): Atelier Emerald Configurator & Purchase Panel */}
            <div className="lg:col-span-5 flex flex-col min-w-0">
              {/* Top Category & Verified Reviews Score Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                <span className="inline-flex items-center gap-2 text-[#182C25] font-inter font-medium text-[11px] tracking-[2.2px] uppercase">
                  <span className="w-4 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
                  {product.category || 'Fine Jewelry'}
                </span>

                {reviewsStats.count > 0 && (
                  <a
                    href="#reviews-section"
                    className="inline-flex items-center gap-1.5 bg-[#F7F3EE] border border-[#E2D6C8] hover:border-[#182C25] px-3 py-1 font-inter text-[11px] text-[#161210] transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#182C25]" />
                    <span className="font-semibold">{reviewsStats.average.toFixed(1)}</span>
                    <span className="text-[#6E6059]">
                      ({reviewsStats.count} Review{reviewsStats.count !== 1 ? 's' : ''})
                    </span>
                  </a>
                )}
              </div>

              {/* Product Title */}
              <h1 className="font-cormorant text-[34px] sm:text-[40px] xl:text-[44px] text-[#161210] font-normal leading-[1.08] mb-3.5">
                {product.name}
              </h1>

              {/* Certified Emerald Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#182C25] border border-[#C9A47B]/40 mb-5 self-start">
                <Gem className="w-3.5 h-3.5 text-[#D6B48F]" />
                <span className="font-inter text-[10px] font-medium uppercase tracking-[1.6px] text-[#FDFCFB]">
                  IGI &amp; GIA Certified &bull; DEF Color / VS+ Clarity
                </span>
              </div>

              {/* Price & Monthly Estimate Panel */}
              <div className="pb-5 border-b border-[#E5DCD2]">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-inter font-semibold text-3xl text-[#161210]">
                      {displayPrice}
                    </span>
                    {isOnSale && (
                      <>
                        <span className="font-inter text-[16px] text-[#888888] line-through">
                          {formatUSD(product.comparePriceVal)}
                        </span>
                        <span className="bg-[#EFE8DF] border border-[#DFD3C3] text-[#182C25] font-inter font-semibold text-[10.5px] uppercase tracking-[1.2px] px-2.5 py-1">
                          Save {formatUSD(savingsUsd)}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {displayPriceVal > 0 && (
                  <p className="font-inter text-[12px] text-[#5C4E47] mt-1.5">
                    or starting at <strong className="text-[#161210]">${monthlyEstimate.toLocaleString('en-US')}/mo</strong> at 0% APR
                  </p>
                )}

                {/* Collapsible Metal & Diamond Breakdown */}
                {hasLivePrice && (
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => setIsBreakdownOpen(!isBreakdownOpen)}
                      className="flex items-center justify-between w-full text-[11px] font-inter uppercase tracking-[1.4px] text-[#182C25] hover:text-[#9A744D] transition-colors py-1 focus:outline-none"
                    >
                      <span>View Transparent Metal &amp; Diamond Breakdown</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isBreakdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isBreakdownOpen && (
                      <div className="mt-2.5 border border-[#DFD3C3] bg-[#F7F3EE] p-4 text-[12px] font-inter text-[#161210] space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[#5C4E47]">
                            Precious Metal ({product.net_gold_weight}g &times; {selectedKarat || product.karat || '14K'} ${Math.round(priceResult.karatRate).toLocaleString('en-US')}/g)
                          </span>
                          <span className="font-medium">
                            ${Math.round(priceResult.goldAmount).toLocaleString('en-US')}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#5C4E47]">Lab-Grown Diamond</span>
                          <span className="font-medium">
                            ${Math.round(priceResult.diamondAmount).toLocaleString('en-US')}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#5C4E47]">Master Setting &amp; Craftsmanship</span>
                          <span className="font-medium">
                            ${Math.round(priceResult.makingAmount).toLocaleString('en-US')}
                          </span>
                        </div>
                        {priceResult.otherAmount > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-[#5C4E47]">Additional Details</span>
                            <span className="font-medium">
                              ${Math.round(priceResult.otherAmount).toLocaleString('en-US')}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-center pt-2 border-t border-[#DFD3C3]">
                          <span className="font-medium">Subtotal</span>
                          <span className="font-medium">
                            ${Math.round(priceResult.subtotal).toLocaleString('en-US')}
                          </span>
                        </div>
                        {parseFloat(product.gst_percentage || 0) > 0 && (
                          <div className="flex justify-between items-center">
                            <span className="text-[#5C4E47]">
                              Tax ({parseFloat(product.gst_percentage || 0)}%)
                            </span>
                            <span className="font-medium">
                              ${Math.round(priceResult.gstAmount).toLocaleString('en-US')}
                            </span>
                          </div>
                        )}
                        <div className="flex justify-between items-center font-semibold text-[13px] pt-2 border-t border-[#DFD3C3] text-[#182C25]">
                          <span>Total Price</span>
                          <span>{displayPrice}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Stock Alert */}
              {isOutOfStock ? (
                <div className="mt-4 px-3.5 py-2 bg-[#FEF2F2] border border-[#FECACA] font-inter font-medium text-[12px] text-[#B91C1C]">
                  Currently Out of Stock
                </div>
              ) : isLowStock ? (
                <div className="mt-4 px-3.5 py-2 bg-[#FFFBEB] border border-[#FDE68A] font-inter font-medium text-[12px] text-[#B45309]">
                  Only {stockCount} left ready to ship &mdash; order soon
                </div>
              ) : null}

              {/* Product Editorial Description */}
              <p className="text-[#4A3E38] font-inter font-light text-[14px] leading-[1.72] my-5">
                {product.description ||
                  'Crafted to order in solid recycled precious metal, this design showcases precision-cut IGI & GIA certified lab-grown diamonds engineered for lasting daily radiance.'}
              </p>

              {/* Framed Step-by-Step Configurator */}
              <div className="bg-[#F7F3EE] border border-[#E2D6C8] p-4 sm:p-5 space-y-5 mb-6">
                {/* 1. Metal Color + Purity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {((product.colour_variants && product.colour_variants.length > 0) ||
                    (product.colour_options && product.colour_options.length > 0)) && (
                    <div>
                      <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210] mb-2.5 block">
                        1. Metal Finish:{' '}
                        <span className="text-[#182C25]">{selectedColour}</span>
                      </span>

                      {product.colour_variants && product.colour_variants.length > 0 ? (
                        <div className="flex flex-wrap gap-2.5">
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
                              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                                selectedColour === variant.colour
                                  ? 'ring-2 ring-offset-2 ring-[#182C25]'
                                  : 'ring-1 ring-offset-1 ring-transparent hover:ring-[#C9A47B]'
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
                        <div className="flex flex-wrap items-center gap-2">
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
                                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                                    selectedColour === col
                                      ? 'ring-2 ring-offset-2 ring-[#182C25]'
                                      : 'ring-1 ring-offset-1 ring-transparent hover:ring-[#C9A47B]'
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
                                className={`px-3 py-1.5 font-inter font-medium text-[11px] border transition-colors ${
                                  selectedColour === col
                                    ? 'bg-[#182C25] border-[#182C25] text-[#FDFCFB]'
                                    : 'bg-white border-[#DFD3C3] text-[#161210] hover:border-[#182C25]'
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

                  {product.karat && (
                    <div>
                      <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210] mb-2.5 block">
                        Metal Purity:{' '}
                        <span className="text-[#182C25]">{selectedKarat || product.karat}</span>
                      </span>
                      {product.available_karats && product.available_karats.length > 1 ? (
                        <div className="flex flex-wrap gap-2">
                          {sortedKarats.map((krt) => (
                            <button
                              key={krt}
                              type="button"
                              onClick={() => setSelectedKarat(krt)}
                              className={`px-3.5 py-2 font-inter text-[11px] font-semibold tracking-wider uppercase border transition-colors ${
                                selectedKarat === krt
                                  ? 'bg-[#182C25] border-[#182C25] text-[#FDFCFB]'
                                  : 'bg-white border-[#DFD3C3] text-[#161210] hover:border-[#182C25]'
                              }`}
                            >
                              {krt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="inline-block px-3.5 py-2 border border-[#DFD3C3] bg-white font-inter text-[11px] font-medium uppercase tracking-wider text-[#161210]">
                          {product.karat} Solid Gold
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 2. Diamond Shape + Carat Weight */}
                {((activeVariant && activeVariant.shapes && activeVariant.shapes.length > 0) ||
                  (product.diamond_price_matrix &&
                    selectedShape &&
                    product.diamond_price_matrix.filter((v) => v.shape_id === selectedShape).length > 0)) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E2D6C8]">
                    {activeVariant && activeVariant.shapes && activeVariant.shapes.length > 0 && (
                      <div>
                        <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210] mb-2.5 block">
                          2. Diamond Cut:{' '}
                          <span className="text-[#182C25] capitalize">{selectedShape || ''}</span>
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {activeVariant.shapes.map((shapeItem) => (
                            <button
                              key={shapeItem.shape_id}
                              type="button"
                              onClick={() => {
                                setSelectedShape(shapeItem.shape_id)
                                setActiveImageIndex(0)
                              }}
                              title={shapeItem.shape_id.charAt(0).toUpperCase() + shapeItem.shape_id.slice(1)}
                              className={`w-10 h-10 border flex items-center justify-center transition-colors ${
                                selectedShape === shapeItem.shape_id
                                  ? 'border-[#182C25] bg-[#182C25] text-[#D6B48F]'
                                  : 'border-[#DFD3C3] bg-white text-[#161210] hover:border-[#182C25]'
                              }`}
                            >
                              <StoneShapeIcon
                                shapeId={shapeItem.shape_id}
                                className="w-6 h-6"
                                strokeWidth={selectedShape === shapeItem.shape_id ? 1.15 : 0.85}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.diamond_price_matrix &&
                      selectedShape &&
                      product.diamond_price_matrix.filter((v) => v.shape_id === selectedShape).length > 0 && (
                        <div>
                          <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210] mb-2.5 block">
                            Diamond Carat:{' '}
                            <span className="text-[#182C25]">{selectedDiamondWeight || ''}</span>
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {product.diamond_price_matrix
                              .filter((v) => v.shape_id === selectedShape)
                              .map((v) => (
                                <button
                                  key={v.weight}
                                  type="button"
                                  onClick={() => setSelectedDiamondWeight(v.weight)}
                                  className={`min-w-[46px] h-9 px-3 flex items-center justify-center font-inter text-[11px] font-medium border transition-colors ${
                                    selectedDiamondWeight === v.weight
                                      ? 'bg-[#182C25] border-[#182C25] text-[#FDFCFB]'
                                      : 'bg-white border-[#DFD3C3] text-[#161210] hover:border-[#182C25]'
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E2D6C8]">
                  {product.size_options && product.size_options.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210]">
                          3. US Ring Size
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsSizeGuideOpen(true)}
                          className="inline-flex items-center gap-1 font-inter text-[10.5px] text-[#182C25] hover:text-[#9A744D] underline underline-offset-2 uppercase tracking-wider"
                        >
                          <Ruler className="w-3.5 h-3.5" />
                          <span>Find My Size</span>
                        </button>
                      </div>
                      <div ref={sizeDropdownRef} className="px-3.5 py-2.5 border border-[#DFD3C3] bg-white relative">
                        <button
                          type="button"
                          onClick={() => setIsSizeOpen(!isSizeOpen)}
                          className="flex items-center justify-between w-full text-[11px] font-inter uppercase tracking-[1.4px] text-[#161210] hover:text-[#182C25] py-0.5 focus:outline-none"
                        >
                          <span>{selectedSize ? `US ${selectedSize}` : 'Select US Size'}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-[#182C25] transition-transform duration-200 ${
                              isSizeOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isSizeOpen && (
                          <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#DFD3C3] shadow-lg z-20 flex flex-col py-1.5 max-h-56 overflow-y-auto">
                            {product.size_options.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => {
                                  setSelectedSize(sz)
                                  setIsSizeOpen(false)
                                }}
                                className={`text-left text-[12px] font-inter transition-colors px-4 py-1.5 ${
                                  selectedSize === sz
                                    ? 'text-[#182C25] font-semibold bg-[#EFE8DF]'
                                    : 'text-[#161210] hover:bg-[#F7F3EE]'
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
                    <span className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210] mb-2 block">
                      Complimentary Engraving
                    </span>
                    <div
                      ref={engravingDropdownRef}
                      className="px-3.5 py-2.5 border border-[#DFD3C3] bg-white relative"
                    >
                      <div className="flex items-center justify-between w-full py-0.5">
                        <label
                          htmlFor="engravingCheckbox"
                          className="cursor-pointer font-inter font-medium text-[11px] tracking-[1.3px] uppercase text-[#161210] truncate pr-2"
                        >
                          {confirmedEngraving && engravingText
                            ? `Engraved: "${engravingText}"`
                            : 'Add Custom Message'}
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
                          className="accent-[#182C25]"
                        />
                      </div>

                      {hasEngraving === 'Yes' && isEngravingOpen && (
                        <div className="absolute top-full left-0 mt-1 w-full bg-white border border-[#DFD3C3] shadow-xl z-20 flex flex-col p-4 space-y-4">
                          <div>
                            <label className="block font-inter font-medium text-[10.5px] tracking-wider uppercase text-[#161210] mb-1.5">
                              Engraving Script
                            </label>
                            <div className="relative">
                              <select
                                value={engravingFont}
                                onChange={(e) => setEngravingFont(e.target.value)}
                                className="w-full h-10 border border-[#DFD3C3] bg-white focus:outline-none focus:border-[#182C25] px-3 font-inter text-[13px] text-[#161210] appearance-none"
                              >
                                <option value="Garamond">Garamond (Classic Script)</option>
                                <option value="Helvetica">Helvetica (Modern Sans)</option>
                              </select>
                              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#6E6059]">
                                <ChevronDown className="w-4 h-4" />
                              </div>
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between items-end mb-1.5">
                              <label className="block font-inter font-medium text-[10.5px] tracking-wider uppercase text-[#161210]">
                                Inside Message
                              </label>
                              <span
                                className={`font-inter text-[11px] ${
                                  engravingText.length >= 20 ? 'text-[#B91C1C]' : 'text-[#888888]'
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
                              className="w-full h-10 border border-[#DFD3C3] bg-white focus:outline-none focus:border-[#182C25] px-3 font-inter text-[13px] text-[#161210]"
                            />
                          </div>

                          {engravingText && (
                            <div className="pt-3 border-t border-[#EFE8DF] text-center">
                              <p className="font-inter text-[10px] uppercase tracking-wider text-[#6E6059] mb-2">
                                Live Preview
                              </p>
                              <div
                                className="text-[#161210] py-2 px-4 bg-[#F7F3EE] border border-[#E2D6C8] inline-block min-w-[180px]"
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
                                className="w-full h-10 mt-3 bg-[#182C25] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.8px] uppercase hover:bg-[#161210] transition-colors"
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

              {/* Main Quantity, Wishlist, Add to Bag & Buy Now Bar */}
              <div className="flex flex-wrap gap-3 mb-5">
                <div className="flex gap-3 flex-shrink-0 w-full sm:w-auto">
                  <div className="flex items-center border border-[#DFD3C3] bg-white h-[52px] flex-1 sm:flex-none">
                    <button
                      type="button"
                      onClick={decreaseQty}
                      className="w-11 h-full flex items-center justify-center hover:bg-[#EFE8DF] transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5 text-[#161210]" />
                    </button>
                    <span className="flex-1 sm:w-10 text-center font-inter text-sm font-medium">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={increaseQty}
                      className="w-11 h-full flex items-center justify-center hover:bg-[#EFE8DF] transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#161210]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={toggleWishlist}
                    className={`w-[52px] h-[52px] flex-shrink-0 border flex items-center justify-center transition-colors ${
                      isWishlisted
                        ? 'bg-[#182C25] border-[#182C25] text-[#D6B48F]'
                        : 'bg-white border-[#DFD3C3] hover:border-[#182C25] text-[#161210]'
                    }`}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isWishlisted ? 'fill-[#D6B48F] stroke-[#D6B48F]' : 'fill-none stroke-current'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex gap-3 flex-1 min-w-[220px]">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={justAddedToBag || isOutOfStock}
                    className={`flex-1 h-[52px] font-inter font-medium text-[11px] tracking-[1.6px] uppercase transition-colors flex items-center justify-center gap-2 ${
                      isOutOfStock
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : justAddedToBag
                          ? 'bg-[#11211B] text-[#D6B48F]'
                          : 'bg-[#182C25] text-[#FDFCFB] hover:bg-[#161210]'
                    }`}
                  >
                    {justAddedToBag ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4 hidden sm:block" />
                        <span>{isOutOfStock ? 'Out of Stock' : 'Add to Bag'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    disabled={isOutOfStock}
                    className={`flex-1 h-[52px] font-inter font-semibold text-[11px] tracking-[1.6px] uppercase transition-colors flex items-center justify-center ${
                      isOutOfStock
                        ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        : 'bg-[#C9A47B] text-[#161210] hover:bg-[#161210] hover:text-[#FDFCFB]'
                    }`}
                  >
                    Buy Now
                  </button>
                </div>
              </div>

              {/* US ZIP FedEx Delivery Estimator */}
              <div className="border border-[#DFD3C3] bg-[#EFE8DF] p-4 sm:p-5">
                <div className="flex items-center justify-between mb-2.5">
                  <h2 className="font-inter font-semibold text-[10.5px] tracking-[1.5px] uppercase text-[#161210]">
                    Estimate Insured US Delivery
                  </h2>
                  <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#182C25] font-semibold">
                    FedEx® Priority
                  </span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={5}
                    placeholder="Enter 5-digit US ZIP code (e.g. 10001)"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value.replace(/\D/g, ''))}
                    className="flex-1 w-0 h-10 border border-[#DFD3C3] bg-white px-3 font-inter text-[13px] text-[#161210] focus:outline-none focus:border-[#182C25]"
                  />
                  <button
                    type="button"
                    onClick={checkDelivery}
                    disabled={isCheckingDelivery || zipCode.length !== 5}
                    className="flex-shrink-0 h-10 px-5 bg-[#182C25] text-[#FDFCFB] font-inter font-medium text-[11px] tracking-[1.4px] uppercase hover:bg-[#161210] transition-colors disabled:bg-[#182C25]/30 disabled:cursor-not-allowed"
                  >
                    {isCheckingDelivery ? 'Checking...' : 'Check'}
                  </button>
                </div>
                {deliveryInfo?.success && (
                  <div className="flex items-start gap-2 text-[#182C25] font-inter text-[12px] mt-3">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">
                        Complimentary Insured FedEx® Delivery to US ZIP {deliveryInfo.zip}
                      </p>
                      <p className="mt-0.5 text-[#3A2D27]">
                        Estimated arrival by <strong>{deliveryInfo.date}</strong> (Adult signature required)
                      </p>
                    </div>
                  </div>
                )}
                {deliveryInfo?.error && (
                  <div className="text-[#B91C1C] font-inter text-[12px] mt-2">{deliveryInfo.error}</div>
                )}
              </div>

              {/* Mobile Trust Strip (visible below configurator on small screens) */}
              <div className="grid grid-cols-3 gap-2.5 lg:hidden mt-4">
                <div className="bg-[#EFE8DF] border border-[#DFD3C3] p-3 text-center">
                  <Truck className="w-4 h-4 text-[#182C25] mx-auto mb-1" />
                  <span className="font-inter text-[9.5px] uppercase tracking-wider text-[#161210] block">
                    Free US Shipping
                  </span>
                </div>
                <div className="bg-[#EFE8DF] border border-[#DFD3C3] p-3 text-center">
                  <ShieldCheck className="w-4 h-4 text-[#182C25] mx-auto mb-1" />
                  <span className="font-inter text-[9.5px] uppercase tracking-wider text-[#161210] block">
                    IGI &amp; GIA
                  </span>
                </div>
                <div className="bg-[#EFE8DF] border border-[#DFD3C3] p-3 text-center">
                  <RefreshCw className="w-4 h-4 text-[#182C25] mx-auto mb-1" />
                  <span className="font-inter text-[9.5px] uppercase tracking-wider text-[#161210] block">
                    30-Day Returns
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Travertine Band: Specifications & Atelier Noir Included Dossier */}
        <section className="w-full bg-[#EFE8DF] border-y border-[#DFD3C3] py-14 md:py-20 px-4 sm:px-6 lg:px-8">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
            {/* Left Specs & Policies Tabs */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.2px] uppercase text-[#182C25] mb-2.5">
                <span className="w-5 h-[1px] bg-[#9A744D]" aria-hidden="true" />
                Technical Dossier
              </span>
              <h2 className="font-cormorant text-[32px] sm:text-[38px] text-[#161210] font-normal leading-tight mb-6">
                Specifications &amp; Ownership Care
              </h2>

              <div className="flex flex-wrap border-b border-[#DFD3C3] mb-5 gap-6">
                {[
                  { id: 'specifications', label: 'Specifications' },
                  { id: 'shipping', label: 'US Shipping' },
                  { id: 'return', label: 'Returns & Warranty' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveDetailTab(tab.id)}
                    className={`pb-3 font-inter text-[11px] font-semibold uppercase tracking-[1.5px] transition-colors border-b-2 -mb-[1px] ${
                      activeDetailTab === tab.id
                        ? 'border-[#182C25] text-[#182C25]'
                        : 'border-transparent text-[#6E6059] hover:text-[#161210]'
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

            {/* Right Atelier Noir "Included With Every Order" Dossier */}
            <div className="lg:col-span-5 bg-[#161210] text-[#FDFCFB] border border-[#C9A47B]/35 p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 font-inter text-[10px] uppercase tracking-[2px] text-[#D6B48F] mb-2">
                Included With Every Order
              </span>
              <h3 className="font-cormorant text-[30px] text-[#FDFCFB] font-normal leading-tight mb-6">
                The Collector Presentation Suite
              </h3>

              <div className="space-y-5 divide-y divide-white/10">
                {INCLUDED_DOSSIER_ITEMS.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className={idx > 0 ? 'pt-5 flex items-start gap-4' : 'flex items-start gap-4'}>
                      <div className="w-10 h-10 bg-[#182C25] border border-[#C9A47B]/40 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#D6B48F] stroke-[1.6]" />
                      </div>
                      <div>
                        <h4 className="font-cormorant text-[21px] text-[#FDFCFB] font-normal leading-snug">
                          {item.title}
                        </h4>
                        <p className="font-inter font-light text-[12.5px] text-[#CFC7BE] leading-[1.6] mt-0.5">
                          {item.note}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/certificate"
                  className="font-inter text-[10.5px] uppercase tracking-[1.6px] text-[#D6B48F] hover:text-white underline underline-offset-4"
                >
                  Verify Diamond Certification
                </Link>
                <Link
                  href="/care"
                  className="font-inter text-[10.5px] uppercase tracking-[1.6px] text-[#EAE4DC] hover:text-[#D6B48F] underline underline-offset-4"
                >
                  Fine Jewelry Care Guide
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Related Pieces ("Complete the Look") */}
        {relatedProducts.length > 0 && (
          <section className="w-full bg-[#FDFCFB] py-14 md:py-20 px-4 sm:px-6 lg:px-8">
            <div className="w-full">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5DCD2] mb-8">
                <div>
                  <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-2">
                    <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
                    Curated Pairings
                  </span>
                  <h2 className="font-cormorant text-[34px] sm:text-[42px] text-[#161210] font-normal leading-tight">
                    Complete the Look
                  </h2>
                </div>

                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 font-inter text-[11px] uppercase tracking-[1.8px] font-medium text-[#161210] hover:text-[#182C25] border-b border-[#161210] pb-1 self-start sm:self-auto transition-colors"
                >
                  Explore Full Collection <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} rate_999={rate999} compact />
                ))}
              </div>
            </div>
          </section>
        )}

        {product && <ReviewSection productId={product.id} />}
      </main>

      {/* Lightbox Image Zoom Modal */}
      {isLightboxOpen && currentMedia?.type === 'image' && (
        <div
          className="fixed inset-0 z-50 bg-[#161210]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close zoom view"
            className="absolute top-5 right-5 w-10 h-10 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {mediaItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrevMedia()
                }}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-[#182C25] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleNextMedia()
                }}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/10 hover:bg-[#182C25] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl max-h-[85vh] bg-[#FDFCFB] p-2 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentMedia.url}
              alt={`${product.name} zoomed preview`}
              className="max-h-[76vh] w-auto object-contain mx-auto"
            />
          </div>
        </div>
      )}

      {/* Inline Find My Ring Size Modal */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#161210]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            className="bg-[#FDFCFB] border border-[#DFD3C3] shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-[#6E6059] hover:text-[#161210]"
              aria-label="Close size guide"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-inter text-[10px] font-semibold uppercase tracking-[2px] text-[#182C25] block mb-1">
              US Standard Sizing
            </span>
            <h2 className="font-cormorant text-3xl text-[#161210] mb-2">Find Your Ring Size</h2>
            <p className="font-inter text-[12.5px] text-[#5C4E47] leading-relaxed mb-5">
              Measure the inside diameter of a ring that fits well, or wrap a strip of paper around your finger and match it to the chart below. When in doubt, size up.
            </p>

            <div className="border border-[#DFD3C3] overflow-hidden mb-5">
              <table className="w-full text-left font-inter text-xs border-collapse">
                <thead>
                  <tr className="bg-[#182C25] text-[#FDFCFB]">
                    <th className="py-2.5 px-4 font-medium">US Size</th>
                    <th className="py-2.5 px-4 font-medium">Diameter</th>
                    <th className="py-2.5 px-4 font-medium">Circumference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DF]">
                  {US_SIZE_CHART_ROWS.map((row, i) => (
                    <tr key={row.size} className={i % 2 === 0 ? 'bg-[#FDFCFB]' : 'bg-[#F7F3EE]'}>
                      <td className="py-2 px-4 font-semibold text-[#161210]">{row.size}</td>
                      <td className="py-2 px-4 text-[#5C4E47]">{row.diameter}</td>
                      <td className="py-2 px-4 text-[#5C4E47]">{row.circ}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between gap-4">
              <Link
                href="/size-guide"
                className="font-inter text-[11px] font-semibold uppercase tracking-wider text-[#182C25] hover:text-[#9A744D] underline underline-offset-4"
              >
                Open Interactive Size Guide &rarr;
              </Link>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(false)}
                className="px-5 py-2.5 bg-[#182C25] text-[#FDFCFB] font-inter text-[11px] uppercase tracking-widest hover:bg-[#161210] transition-colors"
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
