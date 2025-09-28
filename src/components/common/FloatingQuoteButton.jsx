import React, { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

const FloatingQuoteButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const plans = [
    {
      id: 'essential',
      name: 'Essential Package',
      price: 'Starting at €299',
      features: ['2-3 minute highlight reel', 'Basic color grading', '1 revision included', 'Digital delivery']
    },
    {
      id: 'premium',
      name: 'Premium Package',
      price: 'Starting at €599',
      features: ['5-7 minute cinematic film', 'Professional color grading', '2 revisions included', 'Custom music selection', 'Digital + USB delivery']
    },
    {
      id: 'luxury',
      name: 'Luxury Package',
      price: 'Starting at €999',
      features: ['Full ceremony + reception film', 'Advanced color grading', 'Unlimited revisions', 'Custom graphics & titles', 'Multiple delivery formats', 'Rush delivery available']
    },
    {
      id: 'custom',
      name: 'Custom Package',
      price: 'Quote on request',
      features: ['Tailored to your needs', 'Consultation included', 'Flexible timeline', 'Premium add-ons available']
    }
  ]

  useGSAP(() => {
    // Floating button entrance animation
    gsap.fromTo('.floating-quote-btn',
      {
        scale: 0,
        opacity: 0,
        rotation: -180
      },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 2
      }
    )

    // Continuous glow pulse animation
    gsap.to('.floating-quote-btn', {
      boxShadow: '0 0 30px rgba(211, 253, 80, 0.6), 0 0 60px rgba(211, 253, 80, 0.3)',
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    })

    // Sparkle animation
    gsap.to('.sparkle', {
      rotation: 360,
      duration: 3,
      ease: "none",
      repeat: -1
    })

    // Modal animations
    if (isModalOpen) {
      gsap.fromTo('.modal-overlay',
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      )
      
      gsap.fromTo('.modal-content',
        { 
          scale: 0.8,
          opacity: 0,
          y: 50
        },
        { 
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.4,
          ease: "back.out(1.7)",
          delay: 0.1
        }
      )

      gsap.fromTo('.plan-card',
        {
          opacity: 0,
          y: 30,
          scale: 0.95
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: "power2.out",
          stagger: 0.1,
          delay: 0.3
        }
      )
    }
  }, [isModalOpen])

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId)
  }

  const handleRequestQuote = async () => {
    if (!selectedPlan) return

    setIsSubmitting(true)
    
    // Simulate API call - replace with actual backend integration
    setTimeout(() => {
      console.log('Quote requested for plan:', selectedPlan)
      setIsSubmitting(false)
      setIsModalOpen(false)
      setSelectedPlan('')
      
      // You can add success notification here
      alert('Quote request submitted! We\'ll get back to you within 24 hours.')
    }, 1500)
  }

  const closeModal = () => {
    gsap.to('.modal-content', {
      scale: 0.8,
      opacity: 0,
      y: 50,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        setIsModalOpen(false)
        setSelectedPlan('')
      }
    })
  }

  return (
    <>
      {/* Floating Quote Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsModalOpen(true)}
          className="floating-quote-btn group relative w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 bg-gradient-to-br from-[#D3FD50] to-[#b8e03e] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg hover:shadow-2xl"
          aria-label="Get a Quote"
        >
          {/* Sparkle Effect */}
          <div className="sparkle absolute -top-1 -right-1 w-4 h-4 text-white opacity-80">
            ✨
          </div>
          
          {/* Quote Icon */}
          <div className="text-black text-xl sm:text-2xl lg:text-3xl font-bold transition-transform duration-300 group-hover:scale-110">
            💬
          </div>
          
          {/* Hover Tooltip */}
          <div className="absolute right-full mr-3 px-3 py-2 bg-black/90 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Get a Quote
            <div className="absolute top-1/2 -right-1 w-2 h-2 bg-black/90 rotate-45 transform -translate-y-1/2"></div>
          </div>
        </button>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div 
          className="modal-overlay fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            className="modal-content relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              aria-label="Close modal"
            >
              <span className="text-2xl">×</span>
            </button>

            {/* Modal Header */}
            <div className="p-6 sm:p-8 border-b border-white/10">
              <h2 className="font-[font2] text-2xl sm:text-3xl lg:text-4xl uppercase text-[#D3FD50] mb-4 text-glow">
                Choose Your Package
              </h2>
              <p className="font-[font1] text-base sm:text-lg text-white/80">
                Select the perfect package for your wedding videography needs
              </p>
            </div>

            {/* Plans Grid */}
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`plan-card group cursor-pointer p-6 rounded-xl border-2 transition-all duration-300 ${
                      selectedPlan === plan.id
                        ? 'border-[#D3FD50] bg-[#D3FD50]/10 shadow-lg shadow-[#D3FD50]/20'
                        : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                    }`}
                    onClick={() => handlePlanSelect(plan.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-[font2] text-lg sm:text-xl uppercase text-white mb-2">
                          {plan.name}
                        </h3>
                        <p className="font-[font1] text-[#D3FD50] text-lg sm:text-xl font-semibold">
                          {plan.price}
                        </p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                        selectedPlan === plan.id
                          ? 'border-[#D3FD50] bg-[#D3FD50]'
                          : 'border-white/40'
                      }`}>
                        {selectedPlan === plan.id && (
                          <div className="w-2 h-2 bg-black rounded-full"></div>
                        )}
                      </div>
                    </div>
                    
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2 text-white/80 text-sm sm:text-base">
                          <span className="text-[#D3FD50] mt-1 flex-shrink-0">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-end">
                <button
                  onClick={closeModal}
                  className="px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/10 transition-all duration-200 font-[font2] uppercase"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRequestQuote}
                  disabled={!selectedPlan || isSubmitting}
                  className={`px-8 py-3 rounded-lg font-[font2] uppercase transition-all duration-200 ${
                    selectedPlan && !isSubmitting
                      ? 'bg-gradient-to-r from-[#D3FD50] to-[#b8e03e] text-black hover:shadow-lg hover:shadow-[#D3FD50]/30 hover:scale-105'
                      : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? 'Submitting...' : 'Request Quote'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default FloatingQuoteButton