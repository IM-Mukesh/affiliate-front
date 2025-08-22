"use client";
import { useParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AdSlot } from "@/components/ad-slot";
import { ProductCard } from "@/components/product-card";
import { ProductFilter } from "@/components/product-filter";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/use-products";
import { useState } from "react";

const categoryNames: Record<string, string> = {
  electronics: "Electronics",
  "home-garden": "Home & Garden",
  furniture: "Furniture",
  clothing: "Clothing",
  sports: "Sports",
  books: "Books",
  beauty: "Beauty",
  automotive: "Automotive",
  toys: "Toys",
};

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const categoryName =
    categoryNames[slug] || slug.charAt(0).toUpperCase() + slug.slice(1);
  const [showFilters, setShowFilters] = useState(false);

  const { data, loading, error, filters, updateFilters, loadMore } =
    useProducts({
      category: slug,
      limit: 12,
    });

  if (loading && !data) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <div className="h-48 bg-muted rounded-lg"></div>
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Error Loading Category</h1>
          <p className="text-muted-foreground mb-8">{error}</p>
          <Button asChild>
            <a href="/">Back to Home</a>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-80">
              <div className="sticky top-24 space-y-6">
                {/* Mobile Filter Toggle */}
                <div className="lg:hidden">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full"
                  >
                    {showFilters ? "Hide Filters" : "Show Filters"}
                  </Button>
                </div>

                {/* Filter Component */}
                <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
                  <ProductFilter
                    filters={filters}
                    onFiltersChange={updateFilters}
                    totalProducts={data?.pagination.totalProducts || 0}
                  />
                </div>

                {/* Sidebar Ad */}
                {/* <AdSlot placement="sidebar" /> */}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              {/* Category Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">{categoryName}</h1>
                <p className="text-muted-foreground">
                  {data?.pagination.totalProducts || 0} products found
                </p>
              </div>

              {/* Products Grid */}
              {data?.products.length === 0 ? (
                <div className="text-center py-12">
                  <h2 className="text-xl font-semibold mb-2">
                    No products found
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    We couldn't find any products in this category.
                  </p>
                  <Button asChild>
                    <a href="/">Browse All Products</a>
                  </Button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.products.map((product, index) => (
                      <div key={product.id}>
                        <ProductCard product={product} showCategory={false} />

                        {/* Inline Ad after every 6 products */}
                        {/* {(index + 1) % 6 === 0 &&
                          index < (data?.products.length || 0) - 1 && (
                            <div className="col-span-full my-8">
                              <AdSlot placement="inline" className="mx-auto" />
                            </div>
                          )} */}
                      </div>
                    ))}
                  </div>

                  {/* Load More Button */}
                  {data?.pagination.hasNextPage && (
                    <div className="text-center mt-12">
                      <Button onClick={loadMore} disabled={loading} size="lg">
                        {loading ? "Loading..." : "Load More Products"}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
