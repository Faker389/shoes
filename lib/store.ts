import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '@/lib/products'

export interface CartItem {
  product: Product
  sizeEU: number
  quantity: number
}

interface CartStore {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, sizeEU: number) => void
  removeItem: (productId: string, sizeEU: number) => void
  updateQuantity: (productId: string, sizeEU: number, quantity: number) => void
  clearCart: () => void
  setIsOpen: (isOpen: boolean) => void
  totalItems: () => number
  totalPrice: () => number
  totalSavings: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, sizeEU) => {
        const items = get().items
        const existingItem = items.find(
          item => item.product.id === product.id && item.sizeEU === sizeEU
        )
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.product.id === product.id && item.sizeEU === sizeEU
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          })
        } else {
          set({ items: [...items, { product, sizeEU, quantity: 1 }] })
        }
        set({ isOpen: true })
      },
      
      removeItem: (productId, sizeEU) => {
        set({
          items: get().items.filter(
            item => !(item.product.id === productId && item.sizeEU === sizeEU)
          ),
        })
      },
      
      updateQuantity: (productId, sizeEU, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, sizeEU)
          return
        }
        set({
          items: get().items.map(item =>
            item.product.id === productId && item.sizeEU === sizeEU
              ? { ...item, quantity }
              : item
          ),
        })
      },
      
      clearCart: () => set({ items: [] }),
      setIsOpen: (isOpen) => set({ isOpen }),
      
      totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: () => get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      totalSavings: () => get().items.reduce(
        (sum, item) => sum + (item.product.resaleAvgPrice - item.product.price) * item.quantity,
        0
      ),
    }),
    {
      name: 'storivia-cart',
    }
  )
)

interface WishlistStore {
  items: Product[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (product) => {
        if (!get().isInWishlist(product.id)) {
          set({ items: [...get().items, product] })
        }
      },
      
      removeItem: (productId) => {
        set({ items: get().items.filter(item => item.id !== productId) })
      },
      
      isInWishlist: (productId) => get().items.some(item => item.id === productId),
    }),
    {
      name: 'storivia-wishlist',
    }
  )
)

interface AuthStore {
  isAuthModalOpen: boolean
  activeTab: 'login' | 'register'
  user: { email: string; name: string } | null
  setAuthModalOpen: (isOpen: boolean) => void
  setActiveTab: (tab: 'login' | 'register') => void
  login: (email: string, name: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthModalOpen: false,
      activeTab: 'login',
      user: null,
      
      setAuthModalOpen: (isOpen) => set({ isAuthModalOpen: isOpen }),
      setActiveTab: (tab) => set({ activeTab: tab }),
      login: (email, name) => set({ user: { email, name }, isAuthModalOpen: false }),
      logout: () => set({ user: null }),
    }),
    {
      name: 'storivia-auth',
    }
  )
)
