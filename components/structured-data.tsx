import { StructuredDataManager } from "@/lib/seo"
import type { Product } from "@/lib/api"

interface StructuredDataProps {
  type: "product" | "breadcrumb" | "website" | "organization"
  data?: any
  product?: Product
  breadcrumbItems?: Array<{ name: string; url: string }>
}

export function StructuredData({ type, product, breadcrumbItems }: StructuredDataProps) {
  let schema: any

  switch (type) {
    case "product":
      if (!product) return null
      schema = StructuredDataManager.generateProductSchema(product)
      break
    case "breadcrumb":
      if (!breadcrumbItems) return null
      schema = StructuredDataManager.generateBreadcrumbSchema(breadcrumbItems)
      break
    case "website":
      schema = StructuredDataManager.generateWebsiteSchema()
      break
    case "organization":
      schema = StructuredDataManager.generateOrganizationSchema()
      break
    default:
      return null
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  )
}
