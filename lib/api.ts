// API client utilities for fetching products and handling requests

export interface Product {
  id: number
  title: string
  slug: string
  description: string
  price: number
  originalPrice: number
  image: string
  images: string[]
  rating: number
  reviews: number
  category: string
  categorySlug: string
  affiliate_link: string
  features: string[]
  inStock: boolean
  brand: string
  tags: string[]
}

export interface ProductsResponse {
  products: Product[]
  pagination: {
    page: number
    limit: number
    totalProducts: number
    totalPages: number
    hasNextPage: boolean
    hasPrevPage: boolean
  }
  filters: {
    category?: string
    search?: string
    minPrice?: string
    maxPrice?: string
    sortBy?: string
  }
}

export interface ProductDetailResponse {
  product: Product
  relatedProducts: Product[]
}

export interface ProductFilters {
  category?: string
  search?: string
  minPrice?: number
  maxPrice?: number
  sortBy?: "featured" | "price-low" | "price-high" | "rating" | "reviews" | "newest"
  page?: number
  limit?: number
}

export class ApiClient {
  private baseUrl: string

  constructor(baseUrl = "") {
    this.baseUrl = baseUrl
  }

  async getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
    const params = new URLSearchParams()

    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        params.append(key, value.toString())
      }
    })

    const response = await fetch(`${this.baseUrl}/api/products?${params}`)

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.statusText}`)
    }

    return response.json()
  }

  async getProduct(id: number): Promise<ProductDetailResponse> {
    const response = await fetch(`${this.baseUrl}/api/products/${id}`)

    if (!response.ok) {
      throw new Error(`Failed to fetch product: ${response.statusText}`)
    }

    return response.json()
  }

  async getProductBySlug(slug: string): Promise<Product | null> {
    // In a real app, you'd have a dedicated endpoint for this
    const response = await this.getProducts({ search: slug })
    return response.products.find((p) => p.slug === slug) || null
  }

  async trackClick(productId: number): Promise<void> {
    try {
      await fetch(`${this.baseUrl}/api/click/${productId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      })
    } catch (error) {
      console.error("Failed to track click:", error)
      // Don't throw error - click tracking shouldn't break user experience
    }
  }
}

// Export a default instance
export const apiClient = new ApiClient()
