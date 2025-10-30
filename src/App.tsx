import { Routes, Route } from 'react-router-dom'
import CustomerView from './components/CustomerView'
import BaristaView from './components/BaristaView'
import { useOrders } from './hooks/useOrders'
import { LanguageProvider } from './contexts/LanguageContext'
import type { LatteArt } from './types'

function App() {
  const { submitOrder } = useOrders()

  const handleOrderSubmit = async (customerName: string, drinkId: string, drinkName: string, latteArt?: LatteArt) => {
    return await submitOrder(customerName, drinkId, drinkName, latteArt)
  }

  return (
    <LanguageProvider>
      <Routes>
        <Route path="/" element={<CustomerView onOrderSubmit={handleOrderSubmit} />} />
        <Route path="/barista" element={<BaristaView />} />
      </Routes>
    </LanguageProvider>
  )
}

export default App
