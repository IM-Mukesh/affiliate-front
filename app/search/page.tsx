"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AdSlot } from "@/components/ad-slot";
import { ProductCard } from "@/components/product-card";
import { ProductFilter } from "@/components/product-filter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProducts } from "@/hooks/use-products";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [showFilters, setShowFilters] = useState(false);

  const { data, loading, error, filters, updateFilters, loadMore } =
    useProducts({
      search: query,
      limit: 12,
    });

  // Update search when URL params change
  useEffect(() => {
    if (query !== filters.search) {
      updateFilters({ search: query });
    }
  }, [query]);

  const highlightSearchTerm = (text: string, searchTerm: string) => {
    if (!searchTerm) return text;

    const regex = new RegExp(`(${searchTerm})`, "gi");
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-200 px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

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
          <h1 className="text-2xl font-bold mb-4">Search Error</h1>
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
            {/* Filters Sidebar */}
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
              {/* Search Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">
                  Search Results{" "}
                  {query && <>for "{highlightSearchTerm(query, query)}"</>}
                </h1>
                <div className="flex items-center justify-between">
                  <p className="text-muted-foreground">
                    {data?.pagination.totalProducts || 0} products found
                    {filters.category && (
                      <>
                        {" "}
                        in <Badge variant="secondary">{filters.category}</Badge>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Active Filters */}
              {(filters.category ||
                filters.minPrice ||
                filters.maxPrice ||
                filters.sortBy !== "featured") && (
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm font-medium">Active filters:</span>
                    {filters.category && (
                      <Badge
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => updateFilters({ category: undefined })}
                      >
                        Category: {filters.category} ×
                      </Badge>
                    )}
                    {filters.minPrice && (
                      <Badge
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => updateFilters({ minPrice: undefined })}
                      >
                        Min: ${filters.minPrice} ×
                      </Badge>
                    )}
                    {filters.maxPrice && (
                      <Badge
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => updateFilters({ maxPrice: undefined })}
                      >
                        Max: ${filters.maxPrice} ×
                      </Badge>
                    )}
                    {filters.sortBy !== "featured" && (
                      <Badge
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => updateFilters({ sortBy: "featured" })}
                      >
                        Sort: {filters.sortBy} ×
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        updateFilters({
                          category: undefined,
                          minPrice: undefined,
                          maxPrice: undefined,
                          sortBy: "featured",
                        })
                      }
                      className="h-6 px-2 text-xs"
                    >
                      Clear all
                    </Button>
                  </div>
                </div>
              )}

              {/* Results */}
              {data?.products.length === 0 ? (
                <div className="text-center py-12">
                  <h2 className="text-xl font-semibold mb-2">
                    No products found
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search terms or filters to find what
                    you're looking for.
                  </p>
                  <div className="space-x-4">
                    <Button
                      variant="outline"
                      onClick={() =>
                        updateFilters({
                          search: "",
                          category: undefined,
                          minPrice: undefined,
                          maxPrice: undefined,
                          sortBy: "featured",
                        })
                      }
                    >
                      Clear Search
                    </Button>
                    <Button asChild>
                      <a href="/">Browse All Products</a>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.products.map((product, index) => (
                      <div key={product.id}>
                        <ProductCard
                          product={{
                            ...product,
                            title: query
                              ? product.title.replace(
                                  new RegExp(`(${query})`, "gi"),
                                  (match) => `**${match}**`
                                )
                              : product.title,
                          }}
                          showCategory={true}
                        />

                        {/* Inline Ad after every 6 products */}
                        {/* {(index + 1) % 6 === 0 && index < (data?.products.length || 0) - 1 && (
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
