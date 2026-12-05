'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ShieldCheck, Award, MessageSquarePlus, Check } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const RATING_LABELS = {
  1: 'Fair',
  2: 'Good',
  3: 'Very Good',
  4: 'Excellent',
  5: 'Extraordinary',
}

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (!productId) return
    fetchReviews()
    checkUser()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId])

  async function checkUser() {
    const {
      data: { session },
    } = await supabase.auth.getSession()
    setUser(session?.user || null)
  }

  async function fetchReviews() {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', productId)
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
      if (!error && data) setReviews(data)
    } catch (err) {
      console.error('[ReviewSection] fetch error:', err)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!user || rating === 0) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Collector'
      const { error } = await supabase.from('reviews').insert({
        product_id: productId,
        user_id: user.id,
        user_name: userName,
        rating: rating,
        review_text: reviewText,
      })
      if (!error) {
        setSubmitSuccess(true)
        setRating(0)
        setReviewText('')
        fetchReviews()
      } else {
        setSubmitError('Unable to save your review right now. Please try again.')
      }
    } catch (err) {
      console.error('[ReviewSection] submit error:', err)
      setSubmitError('Unexpected error submitting review.')
    } finally {
      setSubmitting(false)
    }
  }

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : null

  const activeScore = hoverRating || rating

  return (
    <section
      id="reviews-section"
      className="w-full bg-[#F7F3EE] border-t border-[#E2D6C8] py-14 md:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="w-full">
        {/* Asymmetric Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-[#DFD3C3] mb-10">
          <div>
            <span className="inline-flex items-center gap-2 font-inter font-medium text-[11px] tracking-[2.4px] uppercase text-[#182C25] mb-2.5">
              <span className="w-5 h-[1px] bg-[#C9A47B]" aria-hidden="true" />
              Collector Impressions
            </span>
            <h2 className="font-cormorant text-[34px] sm:text-[42px] text-[#161210] font-normal leading-tight">
              Verified Piece Reviews
            </h2>
          </div>

          <div className="flex items-center gap-4 bg-[#FDFCFB] border border-[#E2D6C8] px-5 py-3.5 self-start md:self-auto">
            <div className="w-10 h-10 bg-[#182C25] text-[#D6B48F] flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 stroke-[1.6]" />
            </div>
            <div>
              <p className="font-cormorant text-[26px] leading-none text-[#161210]">
                {avgRating ? `${avgRating} / 5.0` : 'Verified Quality'}
              </p>
              <p className="font-inter text-[11px] text-[#6E6059] mt-1">
                {reviews.length > 0
                  ? `Based on ${reviews.length} collector review${reviews.length !== 1 ? 's' : ''}`
                  : 'Be the first collector to review this piece'}
              </p>
            </div>
          </div>
        </div>

        {/* Split Layout: Review Form (Left 4 cols) + Approved Reviews Grid (Right 8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Submission Box */}
          <div className="lg:col-span-4 bg-[#FDFCFB] border border-[#DFD3C3] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-[#182C25] mb-2">
              <MessageSquarePlus className="w-4 h-4 stroke-[1.6]" />
              <span className="font-inter text-[10.5px] uppercase tracking-[1.8px] font-medium">
                Share Your Experience
              </span>
            </div>
            <h3 className="font-cormorant text-[26px] text-[#161210] leading-tight mb-4">
              Write a Collector Review
            </h3>

            {!user ? (
              <div className="bg-[#EFE8DF] border border-[#DFD3C3] p-5 space-y-4">
                <p className="font-inter font-light text-[13px] text-[#3A2D27] leading-relaxed">
                  Sign in to your Blush &amp; Brilliance account to share fit notes, craftsmanship feedback, and photos of your piece.
                </p>
                <Link
                  href={
                    typeof window !== 'undefined'
                      ? `/account/login?redirect=${encodeURIComponent(window.location.pathname)}`
                      : '/account/login'
                  }
                  className="inline-flex items-center justify-center w-full bg-[#182C25] hover:bg-[#161210] text-[#FDFCFB] py-3.5 px-5 font-inter text-[11px] font-medium uppercase tracking-[1.8px] transition-colors"
                >
                  Sign In to Review
                </Link>
              </div>
            ) : submitSuccess ? (
              <div className="bg-[#182C25] text-[#FDFCFB] p-5 border-l-4 border-[#D6B48F] space-y-2">
                <div className="flex items-center gap-2 text-[#D6B48F] font-inter text-[11px] uppercase tracking-[1.5px]">
                  <Check className="w-4 h-4" /> Review Submitted
                </div>
                <p className="font-inter font-light text-[13px] text-[#EAE4DC]">
                  Thank you for sharing your impressions. Your review will appear once verified.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-inter text-[11px] uppercase tracking-[1.5px] text-[#3A2D27] font-medium">
                      Select Rating
                    </span>
                    {activeScore > 0 && (
                      <span className="font-inter text-[11px] text-[#182C25] font-medium">
                        {activeScore}.0 &bull; {RATING_LABELS[activeScore]}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((score) => {
                      const active = score <= activeScore
                      return (
                        <button
                          key={score}
                          type="button"
                          onClick={() => setRating(score)}
                          onMouseEnter={() => setHoverRating(score)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Rate ${score} out of 5`}
                          className={`py-2.5 font-inter text-[12px] font-medium border transition-colors ${
                            active
                              ? 'bg-[#182C25] text-[#D6B48F] border-[#182C25]'
                              : 'bg-white text-[#5C4E47] border-[#DFD3C3] hover:border-[#182C25]'
                          }`}
                        >
                          {score}/5
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="product-review-text"
                    className="block font-inter text-[11px] uppercase tracking-[1.5px] text-[#3A2D27] font-medium mb-2"
                  >
                    Your Impressions
                  </label>
                  <textarea
                    id="product-review-text"
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Comment on stone brilliance, setting comfort, metal finish, or delivery..."
                    rows={4}
                    className="w-full p-3.5 border border-[#DFD3C3] bg-white font-inter text-[13.5px] text-[#161210] focus:outline-none focus:border-[#182C25] resize-y"
                  />
                </div>

                {submitError && (
                  <p className="font-inter text-[12px] text-[#B91C1C]">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={rating === 0 || submitting}
                  className="w-full bg-[#182C25] hover:bg-[#161210] text-[#FDFCFB] py-3.5 px-6 font-inter text-[11px] font-medium uppercase tracking-[1.8px] transition-colors disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            )}
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-8">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-[#FDFCFB] border border-[#E2D6C8] p-6 h-40 animate-pulse"
                  />
                ))}
              </div>
            ) : reviews.length === 0 ? (
              <div className="bg-[#FDFCFB] border border-[#DFD3C3] p-8 sm:p-10 text-center">
                <p className="font-cormorant text-[28px] text-[#161210]">
                  No collector reviews yet for this design.
                </p>
                <p className="font-inter font-light text-[13.5px] text-[#6E6059] mt-2 max-w-md mx-auto">
                  Every order arrives IGI or GIA certified with complimentary insured FedEx delivery across the United States.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="bg-[#FDFCFB] border border-[#DFD3C3] p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-inter text-[11px] font-semibold uppercase tracking-[1px] text-[#182C25]">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#182C25]" />
                          {review.rating}.0 / 5.0
                        </span>
                        <span className="font-inter text-[11px] text-[#888888]">
                          {new Date(review.created_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                      {review.review_text && (
                        <p className="font-cormorant italic text-[19px] text-[#161210] leading-[1.6]">
                          &ldquo;{review.review_text}&rdquo;
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#EFE8DF] flex items-center justify-between">
                      <span className="font-inter text-[13px] font-medium text-[#3A2D27]">
                        {review.user_name}
                      </span>
                      <span className="font-inter text-[10px] uppercase tracking-[1.4px] text-[#9A744D]">
                        Verified Collector
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
