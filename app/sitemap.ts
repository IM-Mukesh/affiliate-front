import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://affiliatehub.com"

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
  ]

  // Category pages
  const categories = [
    "electronics",
    "home-garden",
    "furniture",
    "clothing",
    "sports",
    "books",
    "beauty",
    "automotive",
    "toys",
  ]

  const categoryPages = categories.map((category) => ({
    url: `${baseUrl}/category/${category}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  // In a real app, you would fetch actual product slugs from your database
  const mockProductSlugs = [
    "wireless-noise-canceling-headphones",
    "smart-fitness-watch",
    "premium-coffee-maker",
    "ergonomic-office-chair",
    "wireless-gaming-mouse",
    "organic-cotton-bed-sheets",
  ]

  const productPages = mockProductSlugs.map((slug) => ({
    url: `${baseUrl}/product/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  return [...staticPages, ...categoryPages, ...productPages]
}
