"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Star,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { productApi } from "@/lib/api-client"
import { normalizeDomain } from "@/lib/domain"

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedSize, setSelectedSize] = useState("48PC CASE")
  const [selectedColor, setSelectedColor] = useState("blue")
  const [quantity, setQuantity] = useState(1)

  const colors = [
    { name: "blue", value: "#3B82F6" },
    { name: "orange", value: "#F97316" },
    { name: "green", value: "#22C55E" },
    { name: "yellow", value: "#EAB308" },
  ]

  const relatedProducts = [
    {
      name: "TON KNITTED",
      price: "From $29.95",
      image: "/placeholder.svg?height=200&width=200&text=TON+KNITTED",
    },
    {
      name: "NEW WHITE COTTON TERRY BAR MOP TOWEL",
      price: "From $60.50",
      image: "/placeholder.svg?height=200&width=200&text=WHITE+COTTON+TERRY",
    },
    {
      name: "NEW WHITE COTTON TERRY CLOTH WASHCLOTH",
      price: "From $60.50",
      image: "/placeholder.svg?height=200&width=200&text=WASHCLOTH",
    },
    {
      name: "NEW WHITE T-SHIRT KNIT WIPING CLOTHS - LIMITED",
      price: "From $61.00",
      image: "/placeholder.svg?height=200&width=200&text=T-SHIRT+KNIT",
    },
    {
      name: "NEW WHITE WIPING",
      price: "From $50.00",
      image: "/placeholder.svg?height=200&width=200&text=WHITE+WIPING",
    },
  ]

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Get domain
        const domain = typeof window !== 'undefined' ? normalizeDomain(window.location.hostname) : 'localhost'
        
        // Try to get product by ID first, then by slug
        let response = await productApi.getBySlug(domain, params.id)
        // try {
        //   response = await productApi.getById(domain, params.id)
        // } catch (err) {
        //   // If ID fails, try slug
        //   response = await productApi.getBySlug(domain, params.id)
        // }
        
        if (response.success) {
          setProduct(response.data)
        } else {
          setError(response.message || 'Product not found')
        }
      } catch (err) {
        console.error('Error fetching product:', err)
        setError(err.message || 'Failed to fetch product')
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchProduct()
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Product not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-3">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-gray-600">
            <a href="/" className="hover:text-primary">
              Home
            </a>
            <span className="mx-2">&gt;</span>
            <span>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white border rounded-lg p-8">
            <img
              src={product.featuredImage || product.images?.[0] || product.image || "/placeholder.svg?height=400&width=400&text=Product+Image"}
              alt={product.name}
              className="w-full h-auto"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h2 className="text-lg font-semibold mb-4">PRODUCT DESCRIPTION</h2>
              <p className="text-gray-700 mb-4">{product.description || product.shortDescription || 'No description available.'}</p>

              {/* Size Options */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Size</label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedSize("48PC CASE")}
                    className={`px-4 py-2 text-sm font-medium rounded ${
                      selectedSize === "48PC CASE"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    48PC CASE
                  </button>
                  <button
                    onClick={() => setSelectedSize("960PC CASE")}
                    className={`px-4 py-2 text-sm font-medium rounded ${
                      selectedSize === "960PC CASE"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    960PC CASE
                  </button>
                </div>
              </div>

              {/* Color Options */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Color</label>
                <div className="flex space-x-2">
                  {colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded border-2 ${
                        selectedColor === color.name ? "border-gray-800" : "border-gray-300"
                      }`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity and Price */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center border rounded">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-100">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 min-w-[60px] text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-100">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-2xl font-bold">${product.price?.toFixed(2) || '0.00'}</div>
              </div>

              {/* Add to Cart Button */}
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold">
                ADD TO CART
              </Button>

              {/* Product Features */}
              <div className="mt-6 space-y-2 text-sm">
                <div className="flex items-start">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  <span>Item #{product._id || product.id || product.sku || 'N/A'}</span>
                </div>
                {product.features && product.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <span className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {product.specifications && (
                <div className="mt-4 text-sm">
                  {product.specifications.material && (
                    <p><strong>Material:</strong> {product.specifications.material}</p>
                  )}
                  {product.specifications.weight && (
                    <p><strong>Weight:</strong> {product.specifications.weight}</p>
                  )}
                  {product.specifications.size && (
                    <p><strong>Size:</strong> {product.specifications.size}</p>
                  )}
                  {product.specifications.color && (
                    <p><strong>Color:</strong> {product.specifications.color}</p>
                  )}
                  {product.specifications.absorbency && (
                    <p><strong>Absorbency:</strong> {product.specifications.absorbency}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="mt-12">
          <p className="text-gray-700 leading-relaxed">
            {product.description || product.shortDescription || 'No detailed description available.'}
          </p>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Related Products</h2>
            <div className="flex space-x-2">
              <button className="p-2 border rounded hover:bg-gray-100">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button className="p-2 border rounded hover:bg-gray-100">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {relatedProducts.map((product, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 overflow-hidden rounded-t-lg">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm">{product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <div className="flex justify-center items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gray-300" />
              ))}
            </div>
            <Button variant="outline" className="mb-4 bg-transparent">
              Write a Review
            </Button>
          </div>

          <div className="border-b mb-8">
            <div className="flex items-center space-x-8 mb-4">
              <h3 className="text-lg font-semibold">Reviews</h3>
              <span className="text-gray-600">0</span>
            </div>
          </div>

          <div className="text-center py-12">
            <div className="flex justify-center items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 text-gray-300" />
              ))}
            </div>
            <p className="text-gray-600">Be the first to review this item</p>
          </div>
        </div>
      </div>

    </div>
  )
}
