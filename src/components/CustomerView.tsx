import { useState, useEffect } from 'react'
import type { Drink, LatteArt } from '../types'
import { useLanguage } from '../contexts/LanguageContext'
import { LanguageSelector } from './LanguageSelector'
import { useMenuAvailability } from '../hooks/useMenuAvailability'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

// Menu will be generated inside component to use translations

interface CustomerViewProps {
  onOrderSubmit: (customerName: string, drinkId: string, drinkName: string, latteArt?: LatteArt) => Promise<any>
}

function CustomerView({ onOrderSubmit }: CustomerViewProps) {
  const { t } = useLanguage()
  const { breadAvailable } = useMenuAvailability()
  const [selectedDrink, setSelectedDrink] = useState<Drink | null>(null)
  const [customerName, setCustomerName] = useState('')
  const [selectedLatteArt, setSelectedLatteArt] = useState<LatteArt | undefined>(undefined)
  const [orderSubmitted, setOrderSubmitted] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showInstallPrompt, setShowInstallPrompt] = useState(false)

  const baseDrinks: Drink[] = [
    { id: '1', name: t.espresso, description: t.espressoDesc, emoji: 'https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=400&h=400&fit=crop' },
    { id: '2', name: t.cappuccino, description: t.cappuccinoDesc, emoji: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop', hasLatteArt: true },
    { id: '3', name: t.cortado, description: t.cortadoDesc, emoji: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop', hasLatteArt: true },
    { id: '4', name: t.americano, description: t.americanoDesc, emoji: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop' },
    { id: '5', name: t.flatWhite, description: t.flatWhiteDesc, emoji: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop', hasLatteArt: true },
    { id: '6', name: t.coldBrew, description: t.coldBrewDesc, emoji: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=400&fit=crop' }
  ]

  const MENU: Drink[] = breadAvailable
    ? [...baseDrinks, { id: '7', name: t.sourdoughBread, description: t.sourdoughBreadDesc, emoji: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=400&fit=crop' }]
    : baseDrinks

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
      setShowInstallPrompt(true)
    }

    window.addEventListener('beforeinstallprompt', handler)

    return () => {
      window.removeEventListener('beforeinstallprompt', handler)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === 'accepted') {
      console.log('User accepted the install prompt')
    }

    setDeferredPrompt(null)
    setShowInstallPrompt(false)
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerName.trim() || !selectedDrink) return

    const order = await onOrderSubmit(
      customerName.trim(),
      selectedDrink.id,
      selectedDrink.name,
      selectedLatteArt
    )

    if (order) {
      console.log('Order submitted successfully:', order)
      setOrderSubmitted(true)

      // Reset after 3 seconds
      setTimeout(() => {
        setSelectedDrink(null)
        setCustomerName('')
        setSelectedLatteArt(undefined)
        setOrderSubmitted(false)
      }, 3000)
    } else {
      // Handle error - could show an error message to the user
      console.error('Failed to submit order')
      alert('Failed to submit order. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-coffee-100 relative overflow-hidden">
      {/* Animated coffee steam effect */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-1/4 w-32 h-32 bg-coffee-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-1/3 w-40 h-40 bg-amber-200 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-orange-200 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Subtle coffee beans pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle, #5c3721 1.5px, transparent 1.5px)', backgroundSize: '30px 30px'}}></div>

      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)" opacity="0.4"/%3E%3C/svg%3E")'}}></div>

      <div className="container mx-auto px-4 py-8 max-w-4xl relative">
        <header className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="text-6xl mb-2">☕</div>
            <div className="h-1 w-16 bg-coffee-500 mx-auto rounded"></div>
          </div>
          <h1 className="text-6xl md:text-7xl font-display font-black text-coffee-900 mb-3 tracking-tight">
            {t.appName}
          </h1>
          <p className="text-xl md:text-2xl text-coffee-700 mb-6 font-light italic">
            {t.tagline}
          </p>

          <div className="flex justify-center mb-6">
            <LanguageSelector />
          </div>

          {showInstallPrompt && (
            <div className="mt-6">
              <button
                onClick={handleInstallClick}
                className="inline-flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 shadow-md transition-all"
              >
                <span className="text-xl">📱</span>
                <span className="font-semibold">{t.installApp}</span>
              </button>
              <button
                onClick={() => setShowInstallPrompt(false)}
                className="ml-3 text-amber-700 hover:text-amber-900 underline"
              >
                {t.maybeLater}
              </button>
            </div>
          )}
        </header>

        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MENU.map((drink) => (
              <button
                key={drink.id}
                onClick={() => setSelectedDrink(drink)}
                className="group bg-gradient-to-br from-white to-coffee-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-left hover:scale-105 transform border-2 border-coffee-100 hover:border-coffee-300 relative overflow-hidden"
              >
                {/* Subtle shine effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative">
                  <div className="mb-4 transform group-hover:scale-105 transition-transform">
                    <div className="w-full h-48 rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow">
                      <img
                        src={drink.emoji}
                        alt={drink.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-coffee-900 mb-2">
                    {drink.name}
                  </h3>
                  <p className="text-coffee-700 text-sm leading-relaxed">
                    {drink.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </main>
      </div>

      {/* Order Modal */}
      {selectedDrink && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-white to-coffee-50 rounded-3xl p-8 max-w-md w-full shadow-2xl border-2 border-coffee-200">
            {!orderSubmitted ? (
              <>
                <div className="text-center mb-6">
                  <div className="mb-4">
                    <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden shadow-lg">
                      <img
                        src={selectedDrink.emoji}
                        alt={selectedDrink.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h2 className="text-3xl font-display font-bold text-coffee-900 mb-2">
                    {selectedDrink.name}
                  </h2>
                  <p className="text-coffee-700">{selectedDrink.description}</p>
                </div>

                <form onSubmit={handleSubmitOrder}>
                  <label className="block mb-2 text-sm font-semibold text-coffee-800">
                    {t.yourName}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.enterYourName}
                    className="w-full px-4 py-3 border-2 border-coffee-200 rounded-xl focus:ring-2 focus:ring-coffee-500 focus:border-coffee-500 mb-4 bg-white"
                    autoFocus
                  />

                  {selectedDrink.hasLatteArt && (
                    <div className="mb-6">
                      <label className="block mb-3 text-sm font-semibold text-coffee-800">
                        {t.chooseLatteArt}
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedLatteArt('heart')}
                          className={`p-4 border-2 rounded-xl transition-all ${
                            selectedLatteArt === 'heart'
                              ? 'border-coffee-600 bg-gradient-to-br from-coffee-50 to-amber-50 shadow-md'
                              : 'border-coffee-200 hover:border-coffee-400 hover:shadow-sm'
                          }`}
                        >
                          <div className="w-16 h-16 mx-auto mb-2 rounded-lg overflow-hidden">
                            <img
                              src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=200&h=200&fit=crop"
                              alt="Heart latte art"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="text-xs font-semibold text-coffee-900">{t.heart}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedLatteArt('tulip')}
                          className={`p-4 border-2 rounded-xl transition-all ${
                            selectedLatteArt === 'tulip'
                              ? 'border-coffee-600 bg-gradient-to-br from-coffee-50 to-amber-50 shadow-md'
                              : 'border-coffee-200 hover:border-coffee-400 hover:shadow-sm'
                          }`}
                        >
                          <div className="w-16 h-16 mx-auto mb-2 rounded-lg overflow-hidden">
                            <img
                              src="https://images.unsplash.com/photo-1606312619070-d48b4cda81f5?w=200&h=200&fit=crop"
                              alt="Tulip latte art"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="text-xs font-semibold text-coffee-900">{t.tulip}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedLatteArt('double-heart')}
                          className={`p-4 border-2 rounded-xl transition-all ${
                            selectedLatteArt === 'double-heart'
                              ? 'border-coffee-600 bg-gradient-to-br from-coffee-50 to-amber-50 shadow-md'
                              : 'border-coffee-200 hover:border-coffee-400 hover:shadow-sm'
                          }`}
                        >
                          <div className="w-16 h-16 mx-auto mb-2 rounded-lg overflow-hidden">
                            <img
                              src="https://images.unsplash.com/photo-1559496417-e7f25c62c0bb?w=200&h=200&fit=crop"
                              alt="Double heart latte art"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="text-xs font-semibold text-coffee-900">{t.doubleHeart}</div>
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDrink(null)
                        setSelectedLatteArt(undefined)
                      }}
                      className="flex-1 px-6 py-3 border-2 border-coffee-300 text-coffee-800 rounded-xl hover:bg-coffee-50 font-semibold transition-all"
                    >
                      {t.cancel}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-coffee-600 to-coffee-700 text-white rounded-xl hover:from-coffee-700 hover:to-coffee-800 font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                    >
                      {t.orderNow}
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">✅</div>
                <h2 className="text-2xl font-bold text-green-600 mb-2">
                  {t.orderReceived}
                </h2>
                <p className="text-gray-600">
                  {customerName}, {t.orderBeingPrepared.replace('{drink}', selectedDrink.name)}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerView
