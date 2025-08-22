"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AdSlot } from "@/components/ad-slot";
import { ProductCard } from "@/components/product-card";
import { SEOHead } from "@/components/seo-head";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  ExternalLink,
  Check,
  Truck,
  Shield,
  RotateCcw,
  Home,
  ChevronRight,
} from "lucide-react";
import { apiClient, type Product } from "@/lib/api";
import { SEOManager } from "@/lib/seo";
import Image from "next/image";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [buyLoading, setBuyLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get product by slug (simplified approach)
        const productsResponse = await apiClient.getProducts({ search: slug });
        const foundProduct = productsResponse.products.find(
          (p) => p.slug === slug
        );

        if (!foundProduct) {
          setError("Product not found");
          return;
        }

        setProduct(foundProduct);

        // Get related products
        const relatedResponse = await apiClient.getProducts({
          category: foundProduct.categorySlug,
          limit: 4,
        });
        setRelatedProducts(
          relatedResponse.products.filter((p) => p.id !== foundProduct.id)
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchProduct();
    }
  }, [slug]);

  const handleBuyClick = async () => {
    if (!product) return;

    setBuyLoading(true);

    try {
      await apiClient.trackClick(product.id);
      window.open(product.affiliate_link, "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Error handling buy click:", error);
      window.open(product.affiliate_link, "_blank", "noopener,noreferrer");
    } finally {
      setBuyLoading(false);
    }
  };

  // Generate metadata for SEO
  const metadata = product ? SEOManager.generateProductMetadata(product) : null;

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="h-96 bg-muted rounded-lg"></div>
                <div className="flex gap-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-20 w-20 bg-muted rounded-lg"
                    ></div>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-6 bg-muted rounded w-1/4"></div>
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col">
        <SEOHead
          title="Product Not Found"
          description="The product you're looking for doesn't exist."
          noIndex={true}
        />
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">
            {error || "The product you're looking for doesn't exist."}
          </p>
          <Button asChild>
            <a href="/">Back to Home</a>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const discountPercentage = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const breadcrumbItems = [
    { name: "Home", url: "/" },
    { name: product.category, url: `/category/${product.categorySlug}` },
    { name: product.title, url: `/product/${product.slug}` },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <SEOHead
        title={`${product.title} - ${product.brand}`}
        description={`${product.description} ⭐ ${product.rating}/5 (${product.reviews} reviews) 💰 $${product.price} (was $${product.originalPrice}) 🚚 Free shipping available.`}
        keywords={[
          product.title,
          product.brand,
          product.category,
          ...product.tags,
          "buy online",
          "best price",
          "reviews",
        ]}
        image={product.image}
        url={`/product/${product.slug}`}
        product={product}
        breadcrumbItems={breadcrumbItems}
      />

      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <a
              href="/"
              className="hover:text-foreground transition-colors flex items-center"
            >
              <Home className="h-4 w-4 mr-1" />
              Home
            </a>
            <ChevronRight className="h-4 w-4" />
            <a
              href={`/category/${product.categorySlug}`}
              className="hover:text-foreground transition-colors"
            >
              {product.category}
            </a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground truncate">{product.title}</span>
          </nav>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Product Images */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {/* Main Image */}
                <div className="relative overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={product.images[selectedImage] || product.image}
                    alt={product.title}
                    width={600}
                    height={400}
                    className="h-96 w-full object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {discountPercentage > 0 && (
                    <Badge className="absolute top-4 right-4 bg-destructive text-lg px-3 py-1">
                      Save {discountPercentage}%
                    </Badge>
                  )}
                </div>

                {/* Thumbnail Images */}
                <div className="flex gap-2 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`flex-shrink-0 h-20 w-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index
                          ? "border-accent"
                          : "border-transparent"
                      }`}
                    >
                      <Image
                        src={image || "/placeholder.svg"}
                        alt={`${product.title} ${index + 1}`}
                        width={80}
                        height={80}
                        className="h-full w-full object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Info & Sidebar */}
            <div className="space-y-6">
              {/* Product Details */}
              <div className="space-y-4">
                <Badge variant="secondary">{product.category}</Badge>

                <h1 className="text-3xl font-bold">{product.title}</h1>

                <p className="text-muted-foreground">by {product.brand}</p>

                {/* Rating */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="ml-1 text-lg font-medium">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-muted-foreground">
                    ({product.reviews.toLocaleString()} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-3xl font-bold text-accent">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="text-xl text-muted-foreground line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  {discountPercentage > 0 && (
                    <p className="text-green-600 font-medium">
                      You save $
                      {(product.originalPrice - product.price).toFixed(2)} (
                      {discountPercentage}% off)
                    </p>
                  )}
                </div>

                {/* Stock Status */}
                <div className="flex items-center space-x-2">
                  {product.inStock ? (
                    <>
                      <Check className="h-5 w-5 text-green-600" />
                      <span className="text-green-600 font-medium">
                        In Stock
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-red-600 font-medium">
                        Out of Stock
                      </span>
                    </>
                  )}
                </div>

                {/* Buy Button */}
                <Button
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-lg py-6"
                  onClick={handleBuyClick}
                  disabled={!product.inStock || buyLoading}
                >
                  <ExternalLink className="mr-2 h-5 w-5" />
                  {buyLoading ? "Loading..." : "Buy on Amazon"}
                </Button>

                {/* Features */}
                <div className="space-y-3">
                  <h3 className="font-semibold">Key Features:</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <Truck className="h-6 w-6 mx-auto mb-1 text-accent" />
                    <p className="text-xs text-muted-foreground">
                      Fast Shipping
                    </p>
                  </div>
                  <div className="text-center">
                    <Shield className="h-6 w-6 mx-auto mb-1 text-accent" />
                    <p className="text-xs text-muted-foreground">
                      Secure Purchase
                    </p>
                  </div>
                  <div className="text-center">
                    <RotateCcw className="h-6 w-6 mx-auto mb-1 text-accent" />
                    <p className="text-xs text-muted-foreground">
                      Easy Returns
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar Ad */}
              {/* <AdSlot placement="sidebar" /> */}
            </div>
          </div>

          {/* Product Description */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">Product Description</h2>
            <div className="prose max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>

          <Separator className="my-12" />

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold mb-8">Related Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard
                    key={relatedProduct.id}
                    product={relatedProduct}
                    showCategory={false}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
