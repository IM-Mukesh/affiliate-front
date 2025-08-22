"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, ExternalLink } from "lucide-react"
import { apiClient, type Product } from "@/lib/api"

interface ProductCardProps {
  product: Product
  showCategory?: boolean
  className?: string
}

export function ProductCard({ product, showCategory = true, className = "" }: ProductCardProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleBuyClick = async () => {
    setIsLoading(true)

    try {
      // Track the click
      await apiClient.trackClick(product.id)

      // Open affiliate link
      window.open(product.affiliate_link, "_blank", "noopener,noreferrer")
    } catch (error) {
      console.error("Error handling buy click:", error)
      // Still open the link even if tracking fails
      window.open(product.affiliate_link, "_blank", "noopener,noreferrer")
    } finally {
      setIsLoading(false)
    }
  }

  const discountPercentage = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <Card className={`group cursor-pointer hover:shadow-lg transition-shadow h-full ${className}`}>
      <CardContent className="p-4 h-full flex flex-col">
        {/* Product Image */}
        <div className="relative overflow-hidden rounded-lg mb-4">
          <a href={`/product/${product.slug}`}>
            <img
              src={product.image || "/placeholder.svg"}
              alt={product.title}
              className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </a>

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <Badge className="absolute top-2 right-2 bg-destructive">Save {discountPercentage}%</Badge>
          )}

          {/* Stock Status */}
          {!product.inStock && (
            <Badge variant="secondary" className="absolute top-2 left-2">
              Out of Stock
            </Badge>
          )}
        </div>

        <div className="flex-1 flex flex-col">
          {/* Category Badge */}
          {showCategory && (
            <Badge variant="secondary" className="w-fit mb-2">
              {product.category}
            </Badge>
          )}

          {/* Product Title */}
          <a href={`/product/${product.slug}`}>
            <h3 className="font-semibold mb-2 line-clamp-2 flex-1 hover:text-accent transition-colors">
              {product.title}
            </h3>
          </a>

          {/* Brand */}
          <p className="text-sm text-muted-foreground mb-2">{product.brand}</p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="ml-1 text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-muted-foreground text-sm ml-2">({product.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-accent">${product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span className="text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              className="flex-1 bg-accent hover:bg-accent/90"
              onClick={handleBuyClick}
              disabled={!product.inStock || isLoading}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              {isLoading ? "Loading..." : "Buy Now"}
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={`/product/${product.slug}`}>Details</a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
