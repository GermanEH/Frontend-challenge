import { createContext, useCallback, useContext, useState } from 'react'
import { Product } from '../types/Product'

interface CartContextType {
  quantity: number
  addToCart: (product: Product, color: string, size: string, qty: number) => void
}

export const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [quantity, setQuantity] = useState(0)

    const addToCart = useCallback((product: Product, color: string, size: string, qty: number) => {
    setQuantity(prev => prev + qty)
    localStorage.setItem('cart', JSON.stringify({      
      productId: product.id,
      name: product.name,
    }))
    alert(`Producto agregado al carrito:\n${product.name}\nColor: ${color}\nTamaño: ${size}\nCantidad: ${qty}`)
  },[quantity])

  return (
    <CartContext.Provider value={{ quantity, addToCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
