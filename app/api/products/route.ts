import { type NextRequest, NextResponse } from "next/server"

// Mock product data - in a real app, this would come from a database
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
  {
    id: 2,
    title: "Smart Fitness Watch",
    slug: "smart-fitness-watch",
    description:
      "Advanced fitness tracking watch with heart rate monitoring, GPS, sleep tracking, and 7-day battery life. Track your workouts and health metrics with precision.",
    price: 249.99,
    originalPrice: 349.99,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    rating: 4.6,
    reviews: 1876,
    category: "Electronics",
    categorySlug: "electronics",
    affiliate_link: "https://amazon.com/example2",
    features: ["Heart Rate Monitor", "GPS Tracking", "Sleep Analysis", "7-day battery"],
    inStock: true,
    brand: "FitTech",
    tags: ["fitness", "smartwatch", "health", "gps"],
  },
  {
    id: 3,
    title: "Premium Coffee Maker",
    slug: "premium-coffee-maker",
    description:
      "Professional-grade coffee maker with programmable brewing, thermal carafe, and built-in grinder. Make café-quality coffee at home every morning.",
    price: 129.99,
    originalPrice: 179.99,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    rating: 4.7,
    reviews: 956,
    category: "Home & Garden",
    categorySlug: "home-garden",
    affiliate_link: "https://amazon.com/example3",
    features: ["Built-in Grinder", "Programmable", "Thermal Carafe", "Auto Shut-off"],
    inStock: true,
    brand: "BrewMaster",
    tags: ["coffee", "kitchen", "appliance", "grinder"],
  },
  {
    id: 4,
    title: "Ergonomic Office Chair",
    slug: "ergonomic-office-chair",
    description:
      "High-back ergonomic office chair with lumbar support, adjustable height, and breathable mesh design. Perfect for long work sessions and maintaining good posture.",
    price: 299.99,
    originalPrice: 399.99,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    rating: 4.5,
    reviews: 743,
    category: "Furniture",
    categorySlug: "furniture",
    affiliate_link: "https://amazon.com/example4",
    features: ["Lumbar Support", "Adjustable Height", "Breathable Mesh", "360° Swivel"],
    inStock: true,
    brand: "ComfortSeating",
    tags: ["office", "ergonomic", "chair", "furniture"],
  },
  {
    id: 5,
    title: "Wireless Gaming Mouse",
    slug: "wireless-gaming-mouse",
    description:
      "High-precision wireless gaming mouse with RGB lighting, programmable buttons, and ultra-fast response time. Dominate your games with professional-grade performance.",
    price: 79.99,
    originalPrice: 99.99,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    rating: 4.4,
    reviews: 1234,
    category: "Electronics",
    categorySlug: "electronics",
    affiliate_link: "https://amazon.com/example5",
    features: ["RGB Lighting", "Programmable Buttons", "Ultra-fast Response", "Wireless"],
    inStock: true,
    brand: "GameTech",
    tags: ["gaming", "mouse", "wireless", "rgb"],
  },
  {
    id: 6,
    title: "Organic Cotton Bed Sheets",
    slug: "organic-cotton-bed-sheets",
    description:
      "Luxurious 100% organic cotton bed sheets with deep pockets, wrinkle-resistant fabric, and ultra-soft feel. Available in multiple colors and sizes.",
    price: 89.99,
    originalPrice: 129.99,
    image: "/placeholder.svg?height=400&width=400",
    images: [
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
      "/placeholder.svg?height=400&width=400",
    ],
    rating: 4.6,
    reviews: 567,
    category: "Home & Garden",
    categorySlug: "home-garden",
    affiliate_link: "https://amazon.com/example6",
    features: ["100% Organic Cotton", "Deep Pockets", "Wrinkle Resistant", "Machine Washable"],
    inStock: true,
    brand: "ComfortHome",
    tags: ["bedding", "organic", "cotton", "sheets"],
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  // Extract query parameters
  const category = searchParams.get("category")
  const search = searchParams.get("search")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")
  const sortBy = searchParams.get("sortBy") || "featured"
  const page = Number.parseInt(searchParams.get("page") || "1")
  const limit = Number.parseInt(searchParams.get("limit") || "12")

  let filteredProducts = [...mockProducts]

  // Apply filters
  if (category) {
    filteredProducts = filteredProducts.filter((product) => product.categorySlug === category)
  }

  if (search) {
    const searchLower = search.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower) ||
        product.tags.some((tag) => tag.toLowerCase().includes(searchLower)),
    )
  }

  if (minPrice) {
    filteredProducts = filteredProducts.filter((product) => product.price >= Number.parseFloat(minPrice))
  }

  if (maxPrice) {
    filteredProducts = filteredProducts.filter((product) => product.price <= Number.parseFloat(maxPrice))
  }

  // Apply sorting
  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price)
      break
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price)
      break
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating)
      break
    case "reviews":
      filteredProducts.sort((a, b) => b.reviews - a.reviews)
      break
    case "newest":
      filteredProducts.sort((a, b) => b.id - a.id)
      break
    default:
      // Featured - keep original order
      break
  }

  // Apply pagination
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  const totalProducts = filteredProducts.length
  const totalPages = Math.ceil(totalProducts / limit)

  return NextResponse.json({
    products: paginatedProducts,
    pagination: {
      page,
      limit,
      totalProducts,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
    filters: {
      category,
      search,
      minPrice,
      maxPrice,
      sortBy,
    },
  })
}
