import { useOrders } from '../hooks/useOrders'
import { useLanguage } from '../contexts/LanguageContext'
import { LanguageSelector } from './LanguageSelector'
import { useMenuAvailability } from '../hooks/useMenuAvailability'
import type { Drink } from '../types'

function BaristaView() {
  const { orders, loading, error, updateOrderStatus } = useOrders()
  const { t } = useLanguage()
  const { breadAvailable, toggleBreadAvailability } = useMenuAvailability()

  const MENU: Drink[] = [
    { id: '1', name: t.espresso, description: t.espressoDesc, emoji: 'https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=400&h=400&fit=crop' },
    { id: '2', name: t.cappuccino, description: t.cappuccinoDesc, emoji: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=400&fit=crop' },
    { id: '3', name: t.cortado, description: t.cortadoDesc, emoji: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop' },
    { id: '4', name: t.americano, description: t.americanoDesc, emoji: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&h=400&fit=crop' },
    { id: '5', name: t.flatWhite, description: t.flatWhiteDesc, emoji: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=400&fit=crop' },
    { id: '6', name: t.coldBrew, description: t.coldBrewDesc, emoji: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400&h=400&fit=crop' },
    { id: '7', name: t.sourdoughBread, description: t.sourdoughBreadDesc, emoji: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=400&fit=crop' }
  ]

  // Filter to show only pending orders
  const pendingOrders = orders.filter((order) => order.status === 'pending')

  const handleCompleteOrder = async (orderId: string) => {
    const success = await updateOrderStatus(orderId, 'completed')
    if (success) {
      console.log('Order completed:', orderId)
    }
  }

  const formatTime = (isoString: string) => {
    const date = new Date(isoString)
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getDrinkInfo = (drinkId: string): Drink | undefined => {
    return MENU.find(drink => drink.id === drinkId)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-coffee-100 via-amber-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4">☕</div>
          <p className="text-xl font-display text-coffee-900">{t.loadingOrders}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-coffee-100 via-amber-50 to-orange-100 flex items-center justify-center">
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-8 max-w-md shadow-lg">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-2xl font-display font-bold text-red-900 mb-2">Error</h2>
          <p className="text-red-700">{error}</p>
          <p className="text-sm text-red-600 mt-4">
            Make sure you have configured your Supabase credentials in the .env file.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-100 via-amber-50 to-orange-100 relative overflow-hidden">
      {/* Animated ambient glow */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute top-10 right-1/4 w-48 h-48 bg-amber-300 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 left-1/4 w-56 h-56 bg-coffee-300 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="absolute top-1/2 right-1/3 w-40 h-40 bg-orange-300 rounded-full blur-3xl animate-pulse" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Coffee beans pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle, #5c3721 1.5px, transparent 1.5px)', backgroundSize: '30px 30px'}}></div>

      {/* Paper texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)" opacity="0.4"/%3E%3C/svg%3E")'}}></div>

      <div className="container mx-auto px-4 py-8 max-w-6xl relative">
        <header className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="text-6xl mb-2">☕</div>
            <div className="h-1 w-16 bg-coffee-500 mx-auto rounded"></div>
          </div>
          <h1 className="text-5xl md:text-6xl font-display font-black text-coffee-900 mb-3 tracking-tight">
            {t.baristaDashboard}
          </h1>
          <p className="text-xl md:text-2xl text-coffee-700 mb-6 font-light italic">
            {t.incomingOrders}
          </p>
          <div className="flex flex-col gap-4 items-center">
            <div className="flex gap-4 items-center">
              <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                {t.live}
              </span>
              <LanguageSelector />
            </div>

            {/* Bread Availability Toggle */}
            <div className="bg-gradient-to-br from-white to-coffee-50 rounded-2xl shadow-lg border-2 border-coffee-100 px-6 py-4 flex items-center gap-4 hover:shadow-xl transition-all">
              <span className="text-3xl">🍞</span>
              <div className="flex-1">
                <p className="font-display font-bold text-coffee-900">{t.breadAvailability}</p>
                <p className="text-sm text-coffee-600">
                  {breadAvailable ? t.available : t.unavailable}
                </p>
              </div>
              <button
                onClick={toggleBreadAvailability}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors shadow-md ${
                  breadAvailable ? 'bg-gradient-to-r from-green-600 to-green-700' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform shadow-sm ${
                    breadAvailable ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </header>

        <main>
          {pendingOrders.length === 0 ? (
            <div className="bg-gradient-to-br from-white to-coffee-50 rounded-3xl p-12 shadow-lg border-2 border-coffee-100 text-center">
              <div className="text-6xl mb-4">☕</div>
              <h2 className="text-3xl font-display font-bold text-coffee-900 mb-2">
                {t.noOrders}
              </h2>
              <p className="text-coffee-600 text-lg">
                {t.waitingForOrders}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingOrders.map((order) => {
                const drinkInfo = getDrinkInfo(order.drink_id)
                return (
                  <div
                    key={order.id}
                    className="group bg-gradient-to-br from-white to-coffee-50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-coffee-100 hover:border-coffee-300 relative overflow-hidden hover:scale-105 transform"
                  >
                    {/* Subtle shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div className="transform group-hover:scale-105 transition-transform">
                          <div className="w-20 h-20 rounded-xl overflow-hidden shadow-md">
                            <img
                              src={drinkInfo?.emoji || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop'}
                              alt={order.drink_name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                        <span className="text-sm text-coffee-500 bg-coffee-50 px-3 py-1 rounded-full font-medium">
                          {formatTime(order.created_at)}
                        </span>
                      </div>

                      <h3 className="text-2xl font-display font-bold text-coffee-900 mb-2">
                        {order.drink_name}
                      </h3>

                      <p className="text-coffee-700 text-sm mb-1 leading-relaxed">
                        {drinkInfo?.description || ''}
                      </p>

                      {order.latte_art && (
                        <div className="mt-3 flex items-center gap-3 bg-gradient-to-br from-amber-50 to-amber-100 px-3 py-2 rounded-lg border border-amber-200 shadow-sm">
                          <div className="w-10 h-10 rounded-lg overflow-hidden">
                            <img
                              src={
                                order.latte_art === 'heart'
                                  ? 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?w=200&h=200&fit=crop'
                                  : order.latte_art === 'tulip'
                                  ? 'https://images.unsplash.com/photo-1606312619070-d48b4cda81f5?w=200&h=200&fit=crop'
                                  : 'https://images.unsplash.com/photo-1559496417-e7f25c62c0bb?w=200&h=200&fit=crop'
                              }
                              alt={`${order.latte_art} latte art`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span className="text-sm font-semibold text-amber-900">
                            {order.latte_art === 'heart' && t.heart}
                            {order.latte_art === 'tulip' && t.tulip}
                            {order.latte_art === 'double-heart' && t.doubleHeart}
                          </span>
                        </div>
                      )}

                      <div className="mt-4 pt-4 border-t border-coffee-200">
                        <p className="text-sm text-coffee-600 mb-3">
                          {t.customer}: <span className="font-bold text-coffee-900">{order.customer_name}</span>
                        </p>

                        <button
                          onClick={() => handleCompleteOrder(order.id)}
                          className="w-full px-4 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all font-semibold shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                          {t.markAsComplete}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </main>

        <div className="mt-8 text-center">
          <p className="text-xl text-coffee-700">
            {t.pendingOrders}: <span className="font-display font-black text-coffee-900">{pendingOrders.length}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default BaristaView
