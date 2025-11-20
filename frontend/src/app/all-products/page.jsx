"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { productApi } from "@/lib/api-client"
import { normalizeDomain } from "@/lib/domain"

export default function AllProductsPage() {
  const [viewMode, setViewMode] = useState("grid")
  const [sortBy, setSortBy] = useState("alphabetically-az")
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get('search')

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Get domain
        const domain = typeof window !== 'undefined' ? normalizeDomain(window.location.hostname) : 'localhost'
        
        // Build filters object
        const filters = {}
        if (searchQuery) {
          filters.search = searchQuery
        }
        
        const response = await productApi.getAll(domain, filters)
        if (response.success) {
          setProducts(response.data || [])
        } else {
          setError(response.message || 'Failed to fetch products')
        }
      } catch (err) {
        console.error('Error fetching products:', err)
        setError(err.message || 'Failed to fetch products')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [searchQuery])

  // Retry function for error recovery
  const handleRetry = () => {
    setError(null)
    setLoading(true)
    const fetchProducts = async () => {
      try {
        // Get domain
        const domain = typeof window !== 'undefined' ? normalizeDomain(window.location.hostname) : 'localhost'
        
        // Build filters object
        const filters = {}
        if (searchQuery) {
          filters.search = searchQuery
        }
        
        const response = await productApi.getAll(domain, filters)
        if (response.success) {
          setProducts(response.data || [])
        } else {
          setError(response.message || 'Failed to fetch products')
        }
      } catch (err) {
        console.error('Error fetching products:', err)
        setError(err.message || 'Failed to fetch products')
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }

  // Sort products based on selected sort option
  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case "alphabetically-az":
        return (a.name || '').localeCompare(b.name || '')
      case "alphabetically-za":
        return (b.name || '').localeCompare(a.name || '')
      case "price-low-high":
        return (parseFloat(a.price) || 0) - (parseFloat(b.price) || 0)
      case "price-high-low":
        return (parseFloat(b.price) || 0) - (parseFloat(a.price) || 0)
      default:
        return 0
    }
  })

  // Handle sort change with validation
  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <button 
            onClick={handleRetry} 
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-2">
        <div className="container mx-auto px-4">
          <div className="text-sm text-gray-600">
            <a href="/" className="hover:text-primary">
              Home
            </a>{" "}
            / Products
            {searchQuery && (
              <>
                {" "}/ Search: {searchQuery}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search Results Header */}
        {searchQuery && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Search className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-blue-800">Search Results</h2>
            </div>
            <p className="text-blue-700">
              Showing results for: <span className="font-medium">"{searchQuery}"</span>
            </p>
            <p className="text-sm text-blue-600 mt-1">
              Found {products.length} product{products.length !== 1 ? 's' : ''}
            </p>
            <Link 
              href="/all-products" 
              className="inline-block mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
            >
              Clear search and show all products
            </Link>
          </div>
        )}

        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white border rounded-lg p-4">
              <h2 className="font-bold text-lg mb-4">FILTER PRODUCTS</h2>

              {/* Industry Filters */}
              <div className="mb-6">
                <h3 className="font-semibold text-sm mb-3 text-gray-700">Industry</h3>
                <div className="space-y-2 text-sm">
                  {[
                    "Cleaning Services",
                    "Food Service",
                    "Healthcare",
                    "Industrial Rags",
                    "Gym Towels",
                    "Spill Containment",
                  ].map((industry) => (
                    <label key={industry} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-gray-700 hover:text-primary cursor-pointer">{industry}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Separator className="my-4" />

              {/* Product Type Filters */}
              <div className="mb-6">
                <div className="space-y-2 text-sm">
                  {[
                    "Microfiber",
                    "White",
                    "Colored",
                    "Cotton",
                    "Fleece",
                    "Low Lint",
                    "Lint Free",
                    "Disposable",
                    "Reusable",
                    "Absorbent",
                    "Automotive",
                    "Bar Mop",
                    "Non-Woven",
                  ].map((type) => (
                    <label key={type} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-gray-700 hover:text-primary cursor-pointer">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Separator className="my-4" />

              {/* Industry Specials */}
              <div className="mb-6">
                <h3 className="font-semibold text-sm mb-3 text-gray-700">INDUSTRY SPECIALS</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <img
                      src="/placeholder.svg?height=40&width=40"
                      alt="New Blue Shop Towels"
                      className="w-10 h-10 rounded"
                    />
                    <div className="text-xs">
                      <div className="font-medium">New Blue Shop Towels</div>
                      <div className="text-gray-600">Wiping Cloths</div>
                      <div className="text-red-600">From $80.00</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <img
                      src="/placeholder.svg?height=40&width=40"
                      alt="Recycled Color Flannel Rags"
                      className="w-10 h-10 rounded"
                    />
                    <div className="text-xs">
                      <div className="font-medium">Recycled Color Flannel Rags</div>
                      <div className="text-gray-600">Colored Cotton Rags</div>
                      <div className="text-red-600">From $75.12</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <img
                      src="/placeholder.svg?height=40&width=40"
                      alt="Recycled Colored T-Shirt Rags"
                      className="w-10 h-10 rounded"
                    />
                    <div className="text-xs">
                      <div className="font-medium">Recycled Colored T-Shirt Rags</div>
                      <div className="text-gray-600">Colored Cotton Rags</div>
                      <div className="text-red-600">From $26.25</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Product Area */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold">
                  {searchQuery ? `Search Results for "${searchQuery}"` : "Products"}
                </h1>
                {sortBy !== "alphabetically-az" && (
                  <p className="text-sm text-gray-600 mt-1">
                    Sorted by: {sortBy === "alphabetically-za" ? "Alphabetically Z-A" : 
                               sortBy === "price-low-high" ? "Price: Low to High" : 
                               sortBy === "price-high-low" ? "Price: High to Low" : ""}
                  </p>
                )}
                <p className="text-sm text-gray-600 mt-1">
                  View: {viewMode === "grid" ? "Grid" : "List"} • {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="border rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="alphabetically-az">Alphabetically A-Z (Default)</option>
                    <option value="alphabetically-za">Alphabetically Z-A</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                  </select>
                  {sortedProducts.length > 0 && (
                    <span className="text-xs text-gray-500">
                      ({sortedProducts.length} products)
                    </span>
                  )}
                </div>

                {/* View Toggle */}
                <div className="flex border rounded overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition-colors duration-200 ${
                      viewMode === "grid" 
                        ? "bg-blue-600 text-white" 
                        : "bg-white text-gray-600 hover:bg-gray-50"
                    }`}
                    title="Grid View"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 transition-colors duration-200 ${
                      viewMode === "list" 
                        ? "bg-blue-600 text-white" 
                        : "bg-white text-gray-600 hover:bg-gray-50"
                    }`}
                    title="List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Display */}
            {sortedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  {searchQuery ? `No products found for "${searchQuery}"` : "No products found."}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  {searchQuery 
                    ? "Try different keywords or browse all products." 
                    : "Try adjusting your filters or check back later."
                  }
                </p>
                {searchQuery && (
                  <Link 
                    href="/all-products" 
                    className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    Browse All Products
                  </Link>
                )}
              </div>
            ) : (
              <>

                
                {viewMode === "grid" ? (
                  // Grid View
                  <div className="grid grid-cols-3 gap-6 mb-8">
                    {sortedProducts.map((product, index) => (
                      <Card key={product._id || product.id || index} className="group hover:shadow-lg transition-shadow relative">
                        <Link href={`/product/${product._id || product.slug || product.id}`}>
                        {product.featured && <Badge className="absolute top-2 right-2 bg-blue-600 text-white z-10">FEATURED</Badge>}
                        <div className="aspect-square bg-gray-100 overflow-hidden">
                          <img
                            src={product.featuredImage || product.images?.[0] || product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <CardContent className="p-4 text-center">
                          <h3 className="font-semibold text-sm mb-2 text-gray-800">{product.name}</h3>
                          <p className="text-red-600 font-semibold">${product.price?.toFixed(2)}</p>
                          {product.category && (
                            <p className="text-xs text-gray-500 mt-1">{product.category}</p>
                          )}
                        </CardContent>
                        </Link>
                      </Card>
                    ))}
                  </div>
                ) : (
                  // List View
                  <div className="space-y-4 mb-8">
                    {sortedProducts.map((product, index) => (
                      <Card key={product._id || product.id || index} className="group hover:shadow-lg transition-shadow relative">
                        <Link href={`/product/${product._id || product.slug || product.id}`}>
                        <div className="flex items-center p-4">
                          {product.featured && <Badge className="absolute top-2 right-2 bg-blue-600 text-white z-10">FEATURED</Badge>}
                          <div className="w-24 h-24 bg-gray-100 overflow-hidden rounded-lg flex-shrink-0">
                            <img
                              src={product.featuredImage || product.images?.[0] || product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="ml-6 flex-1">
                            <h3 className="font-semibold text-lg text-gray-800 mb-2">{product.name}</h3>
                            {product.category && (
                              <p className="text-sm text-gray-600 mb-1">{product.category}</p>
                            )}
                            {(product.description || product.shortDescription) && (
                              <p className="text-sm text-gray-500 line-clamp-2">{product.description || product.shortDescription}</p>
                            )}
                          </div>
                          <div className="text-right ml-4">
                            <p className="text-red-600 font-semibold text-lg">${product.price?.toFixed(2)}</p>
                            {product.inStock !== undefined && (
                              <p className={`text-xs mt-1 ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                                {product.inStock ? 'In Stock' : 'Out of Stock'}
                              </p>
                            )}
                          </div>
                        </div>
                        </Link>
                      </Card>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* Pagination */}
            <div className="flex justify-center items-center space-x-2">
              <button className="p-2 border rounded hover:bg-gray-50">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
              <button className="px-3 py-2 border rounded hover:bg-gray-50">2</button>
              <button className="p-2 border rounded hover:bg-gray-50">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
