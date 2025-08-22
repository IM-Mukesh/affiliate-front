import { type NextRequest, NextResponse } from "next/server"

// Mock product data (same as above, but in a real app this would be in a shared file)
const mockProducts = [
  {
    id: 1,
    title: "Wireless Noise-Canceling Headphones",
    slug: "wireless-noise-canceling-headphones",
    description:
      "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for travel, work, or everyday listening.",
    price: 199.99,
    originalPrice: 299.99,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    rating: 4.8,
    reviews: 2341,
    category: "Electronics",
    categorySlug: "electronics",
    affiliate_link: "https://amazon.com/example1",
    features: ["Active Noise Cancellation", "30-hour battery", "Quick charge", "Bluetooth 5.0"],
    inStock: true,
    brand: "AudioTech",
    tags: ["wireless", "noise-canceling", "premium", "travel"],
  },
  // ... other products would be here
]

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const productId = Number.parseInt(params.id)

  const product = mockProducts.find((p) => p.id === productId)

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 })
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = mockProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4)

  return NextResponse.json({
    product,
    relatedProducts,
  })
}
