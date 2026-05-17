import { ShopLayout } from '@/app/shop/page'
import { products } from '@/lib/products'

export default function NewArrivalsPage() {
  const newProducts = products.filter(p => p.tags.includes('new'))
  
  return (
    <ShopLayout
      title="NEW ARRIVALS"
      subtitle={`${newProducts.length} products`}
      initialProducts={newProducts}
    />
  )
}
