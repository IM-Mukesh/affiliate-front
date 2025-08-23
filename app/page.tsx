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
    title: "Rossetta Astronaut Galaxy Projector Star Projector LED Night Light",
    price: "₹2716",

    originalPrice: "₹5262",
    image: "https://m.media-amazon.com/images/I/61erm1MRIKL._AC_SL1500_.jpg",
    rating: 4.8,
    reviews: 2341,
    category: "Home Decor",
    affiliate_link: "https://amzn.to/3VfYCva",
  },
  {
    id: 2,
    title:
      "3 Pcs Thinker Statue, Silence is Gold Abstract Art Figurine, No Hear No See No Speak Modern Home Resin Sculptures Decorative Objects Decor for Home Office Bookshelf Desktop(Black) (A-41)",
    price: "₹2099.48",
    originalPrice: "₹8100.00",
    image: "https://m.media-amazon.com/images/I/51Ak6-eAJQL._AC_SL1500_.jpg",
    rating: 4.6,
    reviews: 1876,
    category: "Decoration",
    affiliate_link: "https://amzn.to/4motTYM",
  },
  {
    id: 3,
    title:
      "Wall Clock Battery Powered 12 inch Silent Wall Clock, Exquisite Modern Style Decorative Clock, Suitable for Home, Office, School, Kitchen, Bedroom, Living Room (Brown)",
    price: "₹2362.03",
    originalPrice: "₹4447.67",
    image: "https://m.media-amazon.com/images/I/81zUyyCmRFL._AC_SL1500_.jpg",
    rating: 4.7,
    reviews: 956,
    category: "Home",
    affiliate_link: "https://amzn.to/47tlrmH",
  },
  {
    id: 4,
    title:
      "5 Pack Flamless Tea Lights Candles Battery Operated - Led Tea Lights Candles with Battry Powered Flickering Fake Tealights for Wedding Party Birthday Home Decoration (Warm White)",
    price: "₹274.80",
    originalPrice: "₹403.03",
    image: "https://m.media-amazon.com/images/I/616DnXR9SlL._AC_SL1500_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Decorations",
    affiliate_link: "https://amzn.to/47bhDWT",
  },
  {
    id: 5,
    title:
      "Drone with Camera for Adults, HD FPV Drones with Upgrade Altitude Hold, One-Key Take Off/Landing, Voice Control, Headless Mode, 2 Batteries, Toys Gifts for Teen Boys Girls, Beginner",
    price: "₹7438.78",
    originalPrice: "₹12542.77",
    image: "https://m.media-amazon.com/images/I/71rS07mCvtL._AC_SL1500_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Electronics",
    affiliate_link: "https://amzn.to/4nhkfrd",
  },
  {
    id: 6,
    title:
      "TIED RIBBONS Decorative Abstract Thinker Men Statue Set Of 3 Modern Art Showpiece Sculpture(Fantasy,Gold,13CmX6Cm) Decoration Items For Home Decor Living Room Bedroom Bookshelf Table Office-Resin",
    price: "₹598",
    originalPrice: " ₹1899",
    image: "https://m.media-amazon.com/images/I/71ZFN-0b1WL._SL1500_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Home decor",
    affiliate_link: "https://amzn.to/47H3d0O",
  },
  {
    id: 7,
    title:
      "TIED RIBBONS Valentine Gift for Girlfriend Boyfriend Husband Wife Girls Boys Birthday Wedding Anniversary Romantic Boat Couple Showpiece for Home Decor Living Room Table,23 Cm,5 Cm,Gold",
    price: "₹599",
    originalPrice: "₹1699",
    image: "https://m.media-amazon.com/images/I/81ufRcPVFtL._SL1500_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Home decor",
    affiliate_link: "https://amzn.to/3UHNveo",
  },
  {
    id: 8,
    title: "LANCER Mens Indus-251 Running Shoe",
    price: "₹553",
    originalPrice: " ₹1649",
    image: "https://m.media-amazon.com/images/I/61BF8O9-txL._SX575_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Shoes  ",
    affiliate_link: "https://amzn.to/4oUFBMA",
  },
  {
    id: 9,
    title:
      "GRECIILOOKS T Shirt for Men Cotton | Textured Oversized Fit Man t-Shirt | Round Neck Half Sleeve Men t-Shirt's (Available in Plus Size and Combo Pack of 2)",
    price: "₹399",
    originalPrice: "₹1999",
    image: "https://m.media-amazon.com/images/I/81FKfp-j0PL._SY606_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Tshirt",
    affiliate_link: "https://amzn.to/4lKM7ma",
  },
  {
    id: 10,
    title:
      "BULLMER Black Trendy Front and Back Printed oversized Round Neck T-shirt for men",
    price: "₹298",
    originalPrice: "₹1499",
    image: "https://m.media-amazon.com/images/I/612Rl6GKHoL._SX522_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Tshirt",
    affiliate_link: "https://amzn.to/4n35jNf",
  },

  {
    id: 11,
    title: "BULLMER Trendy Printed/Colourblock Baggy/Oversized Tshirt for Men",
    price: "₹298",
    originalPrice: "₹1999",
    image: "https://m.media-amazon.com/images/I/61rby83ia3L._SY606_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Tshirt",
    affiliate_link: "https://amzn.to/4lFlzmk",
  },

  {
    id: 12,
    title: "TAGDO Men's Jacquard Chain Polo Shirt (2020)",
    price: "₹399",
    originalPrice: "₹1599",
    image: "https://m.media-amazon.com/images/I/61w7r7NhqJL._SY606_.jpg",
    rating: 4.5,
    reviews: 743,
    category: "Tshirt",
    affiliate_link: "https://amzn.to/3UIoDmD",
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
