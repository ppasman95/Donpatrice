export interface Drink {
  id: string
  name: string
  description: string
  emoji: string
  hasLatteArt?: boolean
}

export type LatteArt = 'heart' | 'tulip' | 'double-heart'

export interface Order {
  id: string
  customer_name: string
  drink_id: string
  drink_name: string
  latte_art?: LatteArt
  created_at: string
  status: 'pending' | 'completed'
}
