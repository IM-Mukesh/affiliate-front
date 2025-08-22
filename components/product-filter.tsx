"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Filter, X } from "lucide-react"
import type { ProductFilters } from "@/lib/api"

interface ProductFilterProps {
  filters: ProductFilters
  onFiltersChange: (filters: Partial<ProductFilters>) => void
  totalProducts: number
}

const categories = [
  { value: "electronics", label: "Electronics" },
  { value: "home-garden", label: "Home & Garden" },
  { value: "furniture", label: "Furniture" },
  { value: "clothing", label: "Clothing" },
  { value: "sports", label: "Sports" },
  { value: "books", label: "Books" },
  { value: "beauty", label: "Beauty" },
  { value: "automotive", label: "Automotive" },
  { value: "toys", label: "Toys" },
]

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "reviews", label: "Most Reviews" },
  { value: "newest", label: "Newest" },
]

export function ProductFilter({ filters, onFiltersChange, totalProducts }: ProductFilterProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([filters.minPrice || 0, filters.maxPrice || 1000])
  const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice?.toString() || "")
  const [tempMaxPrice, setTempMaxPrice] = useState(filters.maxPrice?.toString() || "")

  const handlePriceRangeChange = (values: number[]) => {
    setPriceRange([values[0], values[1]])
    onFiltersChange({
      minPrice: values[0] > 0 ? values[0] : undefined,
      maxPrice: values[1] < 1000 ? values[1] : undefined,
    })
  }

  const handleManualPriceChange = () => {
    const minPrice = tempMinPrice ? Number.parseFloat(tempMinPrice) : undefined
    const maxPrice = tempMaxPrice ? Number.parseFloat(tempMaxPrice) : undefined

    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
      return // Invalid range
    }

    onFiltersChange({ minPrice, maxPrice })
    setPriceRange([minPrice || 0, maxPrice || 1000])
  }

  const clearAllFilters = () => {
    onFiltersChange({
      category: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: "featured",
    })
    setPriceRange([0, 1000])
    setTempMinPrice("")
    setTempMaxPrice("")
  }

  const hasActiveFilters = filters.category || filters.minPrice || filters.maxPrice || filters.sortBy !== "featured"

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearAllFilters}>
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
        <p className="text-sm text-muted-foreground">{totalProducts} products</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Sort By */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Sort By</Label>
          <Select
            value={filters.sortBy || "featured"}
            onValueChange={(value) => onFiltersChange({ sortBy: value as ProductFilters["sortBy"] })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Category Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Category</Label>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="all-categories"
                checked={!filters.category}
                onCheckedChange={(checked) => {
                  if (checked) {
                    onFiltersChange({ category: undefined })
                  }
                }}
              />
              <Label htmlFor="all-categories" className="text-sm">
                All Categories
              </Label>
            </div>
            {categories.map((category) => (
              <div key={category.value} className="flex items-center space-x-2">
                <Checkbox
                  id={category.value}
                  checked={filters.category === category.value}
                  onCheckedChange={(checked) => {
                    onFiltersChange({
                      category: checked ? category.value : undefined,
                    })
                  }}
                />
                <Label htmlFor={category.value} className="text-sm">
                  {category.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Range */}
        <div className="space-y-4">
          <Label className="text-sm font-medium">Price Range</Label>

          {/* Price Slider */}
          <div className="px-2">
            <Slider
              value={priceRange}
              onValueChange={handlePriceRangeChange}
              max={1000}
              min={0}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>$0</span>
              <span>$1000+</span>
            </div>
          </div>

          {/* Manual Price Input */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label htmlFor="min-price" className="text-xs">
                Min Price
              </Label>
              <Input
                id="min-price"
                type="number"
                placeholder="0"
                value={tempMinPrice}
                onChange={(e) => setTempMinPrice(e.target.value)}
                onBlur={handleManualPriceChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleManualPriceChange()
                  }
                }}
              />
            </div>
            <div>
              <Label htmlFor="max-price" className="text-xs">
                Max Price
              </Label>
              <Input
                id="max-price"
                type="number"
                placeholder="1000"
                value={tempMaxPrice}
                onChange={(e) => setTempMaxPrice(e.target.value)}
                onBlur={handleManualPriceChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleManualPriceChange()
                  }
                }}
              />
            </div>
          </div>

          {/* Current Price Range Display */}
          {(filters.minPrice || filters.maxPrice) && (
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                ${filters.minPrice || 0} - ${filters.maxPrice || "1000+"}
              </Badge>
            </div>
          )}
        </div>

        <Separator />

        {/* Quick Price Filters */}
        <div className="space-y-3">
          <Label className="text-sm font-medium">Quick Price Filters</Label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onFiltersChange({ minPrice: undefined, maxPrice: 50 })}
              className={filters.maxPrice === 50 ? "bg-accent text-accent-foreground" : ""}
            >
              Under $50
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onFiltersChange({ minPrice: 50, maxPrice: 100 })}
              className={filters.minPrice === 50 && filters.maxPrice === 100 ? "bg-accent text-accent-foreground" : ""}
            >
              $50 - $100
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onFiltersChange({ minPrice: 100, maxPrice: 200 })}
              className={filters.minPrice === 100 && filters.maxPrice === 200 ? "bg-accent text-accent-foreground" : ""}
            >
              $100 - $200
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onFiltersChange({ minPrice: 200, maxPrice: undefined })}
              className={filters.minPrice === 200 && !filters.maxPrice ? "bg-accent text-accent-foreground" : ""}
            >
              Over $200
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
