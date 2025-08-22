import type { Metadata } from "next"
import type { Product } from "@/lib/api"

export interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: "website" | "article" | "product"
  price?: number
  currency?: string
  availability?: "in_stock" | "out_of_stock"
  brand?: string
  category?: string
}

export class SEOManager {
  private static baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://affiliatehub.com"
  private static siteName = "AffiliateHub"
  private static defaultImage = "/og-image.jpg"

  static generateMetadata(config: SEOConfig): Metadata {
    const {
      title,
      description,
      keywords = [],
      image = this.defaultImage,
      url,
      type = "website",
      price,
      currency = "USD",
      availability,
      brand,
      category,
    } = config

    const fullTitle = title.includes(this.siteName) ? title : `${title} | ${this.siteName}`
    const fullUrl = url ? `${this.baseUrl}${url}` : this.baseUrl
    const fullImageUrl = image.startsWith("http") ? image : `${this.baseUrl}${image}`

    const metadata: Metadata = {
      title: fullTitle,
      description,
      keywords: keywords.join(", "),
      authors: [{ name: this.siteName }],
      creator: this.siteName,
      publisher: this.siteName,
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      openGraph: {
        type,
        title: fullTitle,
        description,
        url: fullUrl,
        siteName: this.siteName,
        images: [
          {
            url: fullImageUrl,
            width: 1200,
            height: 630,
            alt: title,
          },
        ],
        locale: "en_US",
      },
      twitter: {
        card: "summary_large_image",
        title: fullTitle,
        description,
        images: [fullImageUrl],
        creator: "@affiliatehub",
      },
      alternates: {
        canonical: fullUrl,
      },
    }

    // Add product-specific metadata
    if (type === "product" && price) {
      metadata.openGraph = {
        ...metadata.openGraph,
        type: "product",
        // @ts-ignore - OpenGraph product properties
        "product:price:amount": price,
        "product:price:currency": currency,
        "product:availability": availability || "in_stock",
        "product:brand": brand,
        "product:category": category,
      }
    }

    return metadata
  }

  static generateProductMetadata(product: Product): Metadata {
    const keywords = [
      product.title,
      product.brand,
      product.category,
      ...product.tags,
      "buy online",
      "best price",
      "reviews",
    ]

    return this.generateMetadata({
      title: `${product.title} - ${product.brand}`,
      description: `${product.description} ⭐ ${product.rating}/5 (${product.reviews} reviews) 💰 $${product.price} (was $${product.originalPrice}) 🚚 Free shipping available.`,
      keywords,
      image: product.image,
      url: `/product/${product.slug}`,
      type: "product",
      price: product.price,
      availability: product.inStock ? "in_stock" : "out_of_stock",
      brand: product.brand,
      category: product.category,
    })
  }

  static generateCategoryMetadata(categoryName: string, categorySlug: string, productCount: number): Metadata {
    return this.generateMetadata({
      title: `${categoryName} Products - Best Deals & Reviews`,
      description: `Discover the best ${categoryName.toLowerCase()} products with honest reviews and unbeatable prices. Browse ${productCount} carefully curated items with detailed comparisons and exclusive deals.`,
      keywords: [categoryName.toLowerCase(), "products", "reviews", "best deals", "buy online", "comparison"],
      url: `/category/${categorySlug}`,
      type: "website",
    })
  }

  static generateSearchMetadata(query: string, resultCount: number): Metadata {
    return this.generateMetadata({
      title: `Search Results for "${query}"`,
      description: `Found ${resultCount} products matching "${query}". Compare prices, read reviews, and find the best deals on quality products.`,
      keywords: [query, "search", "products", "reviews", "best deals"],
      url: `/search?q=${encodeURIComponent(query)}`,
      type: "website",
    })
  }
}

// Structured Data (Schema.org) generators
export class StructuredDataManager {
  static generateProductSchema(product: Product) {
    return {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.description,
      image: product.images,
      brand: {
        "@type": "Brand",
        name: product.brand,
      },
      category: product.category,
      sku: product.id.toString(),
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: "USD",
        availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/product/${product.slug}`,
        seller: {
          "@type": "Organization",
          name: "AffiliateHub",
        },
        priceValidUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], // 30 days
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviews,
        bestRating: 5,
        worstRating: 1,
      },
      review: {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: product.rating,
          bestRating: 5,
        },
        author: {
          "@type": "Person",
          name: "AffiliateHub Editorial Team",
        },
        reviewBody: `Excellent ${product.category.toLowerCase()} product with ${product.rating}/5 rating based on ${product.reviews} customer reviews.`,
      },
    }
  }

  static generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${process.env.NEXT_PUBLIC_BASE_URL}${item.url}`,
      })),
    }
  }

  static generateWebsiteSchema() {
    return {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "AffiliateHub",
      description: "Find the best products with detailed reviews and amazing deals from trusted retailers.",
      url: process.env.NEXT_PUBLIC_BASE_URL,
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
      publisher: {
        "@type": "Organization",
        name: "AffiliateHub",
        logo: {
          "@type": "ImageObject",
          url: `${process.env.NEXT_PUBLIC_BASE_URL}/logo.png`,
        },
      },
    }
  }

  static generateOrganizationSchema() {
    return {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "AffiliateHub",
      description: "Your trusted source for product reviews and deals",
      url: process.env.NEXT_PUBLIC_BASE_URL,
      logo: `${process.env.NEXT_PUBLIC_BASE_URL}/logo.png`,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-555-123-4567",
        contactType: "customer service",
        availableLanguage: "English",
      },
      sameAs: [
        "https://twitter.com/affiliatehub",
        "https://facebook.com/affiliatehub",
        "https://instagram.com/affiliatehub",
      ],
    }
  }
}
