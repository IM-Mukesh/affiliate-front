"use client"

import { useState } from "react"
import useSWR from "swr"
import type { ProductsResponse, ProductFilters } from "@/lib/api"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function useProducts(initialFilters: ProductFilters = {}) {
  const [filters, setFilters] = useState<ProductFilters>(initialFilters)

  // Create cache key from filters
  const cacheKey = `/api/products?${new URLSearchParams(
    Object.entries(filters).reduce(
      (acc, [key, value]) => {
        if (value !== undefined && value !== null) {
          acc[key] = value.toString()
        }
        return acc
      },
      {} as Record<string, string>,
    ),
  ).toString()}`

  const { data, error, isLoading, mutate } = useSWR<ProductsResponse>(cacheKey, fetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 60000, // 1 minute
    errorRetryCount: 3,
    errorRetryInterval: 1000,
  })

  const updateFilters = (newFilters: Partial<ProductFilters>) => {
    const updatedFilters = { ...filters, ...newFilters, page: 1 } // Reset to page 1 when filters change
    setFilters(updatedFilters)
  }

  const loadMore = () => {
    if (data?.pagination.hasNextPage) {
      const nextPage = (filters.page || 1) + 1
      const updatedFilters = { ...filters, page: nextPage }
      setFilters(updatedFilters)
    }
  }

  const refresh = () => {
    mutate()
  }

  return {
    data,
    loading: isLoading,
    error: error?.message || null,
    filters,
    updateFilters,
    loadMore,
    refresh,
  }
}
