import { useState, useEffect } from 'react'
import type { Order, LatteArt } from '../types'

const ORDERS_KEY = 'pats-coffee-orders'

// Helper to get orders from localStorage
const getStoredOrders = (): Order[] => {
  const stored = localStorage.getItem(ORDERS_KEY)
  return stored ? JSON.parse(stored) : []
}

// Helper to save orders to localStorage
const saveOrders = (orders: Order[]) => {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  // Dispatch custom event for cross-tab communication
  window.dispatchEvent(new CustomEvent('ordersUpdated'))
}

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load orders from localStorage
  const fetchOrders = () => {
    try {
      const storedOrders = getStoredOrders()
      setOrders(storedOrders)
      setLoading(false)
    } catch (err) {
      setError('Failed to load orders')
      setLoading(false)
    }
  }

  // Submit a new order
  const submitOrder = async (customerName: string, drinkId: string, drinkName: string, latteArt?: LatteArt) => {
    try {
      const newOrder: Order = {
        id: crypto.randomUUID(),
        customer_name: customerName,
        drink_id: drinkId,
        drink_name: drinkName,
        latte_art: latteArt,
        created_at: new Date().toISOString(),
        status: 'pending'
      }

      const currentOrders = getStoredOrders()
      const updatedOrders = [newOrder, ...currentOrders]
      saveOrders(updatedOrders)
      setOrders(updatedOrders)

      return newOrder
    } catch (err) {
      setError('Failed to submit order')
      return null
    }
  }

  // Update order status
  const updateOrderStatus = async (orderId: string, status: 'pending' | 'completed') => {
    try {
      const currentOrders = getStoredOrders()
      const updatedOrders = currentOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
      saveOrders(updatedOrders)
      setOrders(updatedOrders)
      return true
    } catch (err) {
      setError('Failed to update order')
      return false
    }
  }

  // Delete an order
  const deleteOrder = async (orderId: string) => {
    try {
      const currentOrders = getStoredOrders()
      const updatedOrders = currentOrders.filter(order => order.id !== orderId)
      saveOrders(updatedOrders)
      setOrders(updatedOrders)
      return true
    } catch (err) {
      setError('Failed to delete order')
      return false
    }
  }

  // Listen for changes (including from other tabs)
  useEffect(() => {
    fetchOrders()

    const handleStorageChange = () => {
      fetchOrders()
    }

    // Listen for custom event (same tab)
    window.addEventListener('ordersUpdated', handleStorageChange)

    // Listen for storage event (other tabs)
    window.addEventListener('storage', handleStorageChange)

    return () => {
      window.removeEventListener('ordersUpdated', handleStorageChange)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  return {
    orders,
    loading,
    error,
    submitOrder,
    updateOrderStatus,
    deleteOrder,
    fetchOrders
  }
}
