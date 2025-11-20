"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { normalizeDomain } from "@/lib/domain"
import { productApi } from "@/lib/api-client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2 } from "lucide-react"

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const domain = normalizeDomain(window.location.hostname)
        const response = await productApi.getAll(domain)
        if (response.success) {
          setProducts(response.data)
        }
      } catch (error) {
        console.error("Error fetching products:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return

    try {
      const domain = normalizeDomain(window.location.hostname)
      const response = await productApi.delete(domain, id)
      if (response.success) {
        setProducts(products.filter((product) => product._id !== id))
      }
    } catch (error) {
      console.error("Error deleting product:", error)
      alert("Failed to delete product")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link href="/admin/products/new">
          <Button className="bg-[#0e2c58] hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Product
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {products.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No products found. Create your first product!
            </CardContent>
          </Card>
        ) : (
          products.map((product) => (
            <Card key={product._id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{product.name}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">
                      {product.category && `${product.category} • `}${product.price ? `$${product.price}` : ""}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Link href={`/admin/products/${product._id}`}>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(product._id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 line-clamp-2">{product.description || product.shortDescription}</p>
                <div className="flex items-center space-x-4 mt-4 text-xs text-gray-500">
                  <span>Stock: {product.inStock ? "In Stock" : "Out of Stock"}</span>
                  <span>Featured: {product.featured ? "Yes" : "No"}</span>
                  <span>Updated: {new Date(product.updatedAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

