import { ShopLayout } from '@/app/shop/page'
import { products } from '@/lib/products'

export default function LimitedPage() {
  const limitedProducts = products.filter(p => p.isLimited)
  
  return (
    <ShopLayout
      title="LIMITED EDITION"
      subtitle={`${limitedProducts.length} exclusive pieces`}
      initialProducts={limitedProducts}
    />
  )
}
