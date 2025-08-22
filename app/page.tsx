"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AdBanner } from "@/components/ad-slot";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp, Zap, Shield } from "lucide-react";

const featuredCategories = [
  {
    name: "Electronics",
    slug: "electronics",
    image: "/placeholder.svg?height=200&width=300",
    productCount: 1250,
  },
  {
    name: "Fashion",
    slug: "fashion",
    image: "/placeholder.svg?height=200&width=300",
    productCount: 890,
  },
  {
    name: "Home & Garden",
    slug: "home-garden",
    image: "/placeholder.svg?height=200&width=300",
    productCount: 650,
  },
  {
    name: "Sports",
    slug: "sports",
    image: "/placeholder.svg?height=200&width=300",
    productCount: 420,
  },
];

const featuredProducts = [
  {
    id: 1,
    title: "Wireless Noise-Canceling Headphones",
    price: "$199.99",
    originalPrice: "$299.99",
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.8,
    reviews: 2341,
    category: "Electronics",
    affiliate_link: "https://amazon.com/example1",
  },
  {
    id: 2,
    title: "Smart Fitness Watch",
    price: "$249.99",
    originalPrice: "$349.99",
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.6,
    reviews: 1876,
    category: "Electronics",
    affiliate_link: "https://amazon.com/example2",
  },
  {
    id: 3,
    title: "Premium Coffee Maker",
    price: "$129.99",
    originalPrice: "$179.99",
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.7,
    reviews: 956,
    category: "Home & Garden",
    affiliate_link: "https://amazon.com/example3",
  },
  {
    id: 4,
    title: "Ergonomic Office Chair",
    price: "$299.99",
    originalPrice: "$399.99",
    image: "/placeholder.svg?height=200&width=200",
    rating: 4.5,
    reviews: 743,
    category: "Furniture",
    affiliate_link: "https://amazon.com/example4",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* <div className="container mx-auto px-4 py-4">
        <AdBanner placement="header" title="Sponsored" useAdSense={false} />
      </div> */}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-muted/50 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find the <span className="text-accent">Best Products</span>
              <br />
              at Amazing Prices
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Discover thousands of carefully curated products with honest
              reviews and unbeatable deals from trusted retailers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90">
                <TrendingUp className="mr-2 h-5 w-5" />
                Browse Trending
              </Button>
              <Button size="lg" variant="outline">
                <Zap className="mr-2 h-5 w-5" />
                Today's Deals
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="h-12 w-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Trusted Reviews</h3>
                <p className="text-muted-foreground">
                  Honest, detailed reviews from real customers to help you make
                  informed decisions.
                </p>
              </div>
              <div className="text-center">
                <div className="h-12 w-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Best Deals</h3>
                <p className="text-muted-foreground">
                  We track prices across multiple retailers to find you the best
                  deals available.
                </p>
              </div>
              <div className="text-center">
                <div className="h-12 w-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast & Easy</h3>
                <p className="text-muted-foreground">
                  Quick search, easy comparison, and direct links to purchase
                  from trusted stores.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Categories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                {/* <h2 className="text-3xl font-bold mb-8">Shop by Category</h2> */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* {featuredCategories.map((category) => (
                    <Card
                      key={category.slug}
                      className="group cursor-pointer hover:shadow-lg transition-shadow"
                    >
                      <CardContent className="p-0">
                        <a href={`/category/${category.slug}`}>
                          <div className="relative overflow-hidden rounded-t-lg">
                            <img
                              src={category.image || "/placeholder.svg"}
                              alt={category.name}
                              className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                          </div>
                          <div className="p-4">
                            <h3 className="text-xl font-semibold mb-1">
                              {category.name}
                            </h3>
                            <p className="text-muted-foreground">
                              {category.productCount} products
                            </p>
                          </div>
                        </a>
                      </CardContent>
                    </Card>
                  ))} */}
                </div>
              </div>

              {/* <div className="lg:w-80">
                <AdBanner placement="sidebar" title="Recommended for you" />
              </div> */}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Featured Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <div key={product.id}>
                  <Card className="group cursor-pointer hover:shadow-lg transition-shadow h-full">
                    <CardContent className="p-4 h-full flex flex-col">
                      <div className="relative overflow-hidden rounded-lg mb-4">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.title}
                          className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <Badge className="absolute top-2 right-2 bg-destructive">
                          Save{" "}
                          {Math.round(
                            ((Number.parseFloat(
                              product.originalPrice.slice(1)
                            ) -
                              Number.parseFloat(product.price.slice(1))) /
                              Number.parseFloat(
                                product.originalPrice.slice(1)
                              )) *
                              100
                          )}
                          %
                        </Badge>
                      </div>

                      <div className="flex-1 flex flex-col">
                        <Badge variant="secondary" className="w-fit mb-2">
                          {product.category}
                        </Badge>

                        <h3 className="font-semibold mb-2 line-clamp-2 flex-1">
                          {product.title}
                        </h3>

                        <div className="flex items-center mb-2">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="ml-1 text-sm font-medium">
                              {product.rating}
                            </span>
                          </div>
                          <span className="text-muted-foreground text-sm ml-2">
                            ({product.reviews} reviews)
                          </span>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-accent">
                              {product.price}
                            </span>
                            <span className="text-muted-foreground line-through">
                              {product.originalPrice}
                            </span>
                          </div>
                        </div>

                        <Button
                          className="w-full bg-accent hover:bg-accent/90"
                          onClick={() => {
                            // Track click before redirect
                            console.log(`Product clicked: ${product.id}`);
                            window.open(product.affiliate_link, "_blank");
                          }}
                        >
                          Buy on Amazon
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* {(index + 1) % 2 === 0 &&
                    index < featuredProducts.length - 1 && (
                      <div className="col-span-full my-8">
                        <AdBanner
                          placement="inline"
                          title="You might also like"
                          className="mx-auto"
                        />
                      </div>
                    )} */}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* <div className="container mx-auto px-4 py-4">
        <AdBanner placement="footer" title="Partner Offers" />
      </div> */}

      <Footer />
    </div>
  );
}
