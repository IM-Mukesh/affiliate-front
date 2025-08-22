"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Search, Clock, TrendingUp } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SearchAutocompleteProps {
  onSearch: (query: string) => void
  placeholder?: string
  className?: string
}

// Mock data for autocomplete suggestions
const popularSearches = [
  "wireless headphones",
  "smart watch",
  "coffee maker",
  "office chair",
  "gaming mouse",
  "bed sheets",
  "laptop stand",
  "bluetooth speaker",
]

const trendingSearches = [
  "noise canceling headphones",
  "ergonomic chair",
  "smart home devices",
  "fitness tracker",
  "wireless charger",
]

const recentSearches = ["wireless mouse", "kitchen appliances", "home decor"]

export function SearchAutocomplete({
  onSearch,
  placeholder = "Search products...",
  className = "",
}: SearchAutocompleteProps) {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Generate suggestions based on query
  useEffect(() => {
    if (query.length === 0) {
      setSuggestions([])
      return
    }

    const allSuggestions = [...popularSearches, ...trendingSearches]
    const filtered = allSuggestions
      .filter((suggestion) => suggestion.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 6)

    setSuggestions(filtered)
  }, [query])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault()
          setHighlightedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev))
          break
        case "ArrowUp":
          e.preventDefault()
          setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1))
          break
        case "Enter":
          e.preventDefault()
          if (highlightedIndex >= 0) {
            handleSuggestionClick(suggestions[highlightedIndex])
          } else if (query.trim()) {
            handleSearch()
          }
          break
        case "Escape":
          setIsOpen(false)
          setHighlightedIndex(-1)
          inputRef.current?.blur()
          break
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, suggestions, highlightedIndex, query])

  // Handle clicks outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim())
      setIsOpen(false)
      setHighlightedIndex(-1)

      // Add to recent searches (in a real app, this would be stored in localStorage)
      if (!recentSearches.includes(query.trim())) {
        recentSearches.unshift(query.trim())
        if (recentSearches.length > 5) {
          recentSearches.pop()
        }
      }
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion)
    onSearch(suggestion)
    setIsOpen(false)
    setHighlightedIndex(-1)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)
    setIsOpen(true)
    setHighlightedIndex(-1)
  }

  const handleInputFocus = () => {
    setIsOpen(true)
  }

  return (
    <div className={`relative ${className}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSearch()
        }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          className="pl-10 pr-4"
          autoComplete="off"
        />
      </form>

      {/* Dropdown */}
      {isOpen && (
        <Card ref={dropdownRef} className="absolute top-full left-0 right-0 mt-1 z-50 max-h-96 overflow-y-auto">
          <CardContent className="p-0">
            {/* Query-based suggestions */}
            {suggestions.length > 0 && (
              <div className="p-2">
                <div className="text-xs font-medium text-muted-foreground mb-2 px-2">Suggestions</div>
                {suggestions.map((suggestion, index) => (
                  <button
                    key={suggestion}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm hover:bg-muted transition-colors flex items-center gap-2 ${
                      index === highlightedIndex ? "bg-muted" : ""
                    }`}
                  >
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <span>{suggestion}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Show default suggestions when no query */}
            {query.length === 0 && (
              <>
                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="p-2 border-b">
                    <div className="text-xs font-medium text-muted-foreground mb-2 px-2 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Recent Searches
                    </div>
                    {recentSearches.slice(0, 3).map((search) => (
                      <button
                        key={search}
                        onClick={() => handleSuggestionClick(search)}
                        className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-muted transition-colors flex items-center gap-2"
                      >
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{search}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Trending Searches */}
                <div className="p-2 border-b">
                  <div className="text-xs font-medium text-muted-foreground mb-2 px-2 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    Trending
                  </div>
                  {trendingSearches.slice(0, 3).map((search) => (
                    <button
                      key={search}
                      onClick={() => handleSuggestionClick(search)}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-muted transition-colors flex items-center gap-2"
                    >
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span>{search}</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        Hot
                      </Badge>
                    </button>
                  ))}
                </div>

                {/* Popular Searches */}
                <div className="p-2">
                  <div className="text-xs font-medium text-muted-foreground mb-2 px-2">Popular</div>
                  {popularSearches.slice(0, 4).map((search) => (
                    <button
                      key={search}
                      onClick={() => handleSuggestionClick(search)}
                      className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-muted transition-colors flex items-center gap-2"
                    >
                      <Search className="h-4 w-4 text-muted-foreground" />
                      <span>{search}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* No results */}
            {query.length > 0 && suggestions.length === 0 && (
              <div className="p-4 text-center text-muted-foreground text-sm">
                No suggestions found for "{query}"
                <br />
                <Button variant="ghost" size="sm" onClick={handleSearch} className="mt-2">
                  Search anyway
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
