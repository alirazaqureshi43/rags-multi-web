"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { normalizeDomain } from "@/lib/domain"
import { pageApi } from "@/lib/api-client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2 } from "lucide-react"

export default function PagesPage() {
  const [pages, setPages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPages = async () => {
      try {
        const domain = normalizeDomain(window.location.hostname)
        const response = await pageApi.getAll(domain)
        if (response.success) {
          setPages(response.data)
        }
      } catch (error) {
        console.error("Error fetching pages:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPages()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this page?")) return

    try {
      const domain = normalizeDomain(window.location.hostname)
      const response = await pageApi.delete(domain, id)
      if (response.success) {
        setPages(pages.filter((page) => page._id !== id))
      }
    } catch (error) {
      console.error("Error deleting page:", error)
      alert("Failed to delete page")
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
        <h1 className="text-3xl font-bold">Pages</h1>
        <Link href="/admin/pages/new">
          <Button className="bg-[#0e2c58] hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Page
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {pages.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No pages found. Create your first page!
            </CardContent>
          </Card>
        ) : (
          pages.map((page) => (
            <Card key={page._id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{page.title}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">/{page.slug}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Link href={`/admin/pages/${page._id}`}>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(page._id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 line-clamp-2">{page.excerpt || page.content}</p>
                <div className="flex items-center space-x-4 mt-4 text-xs text-gray-500">
                  <span>Status: {page.isPublished ? "Published" : "Draft"}</span>
                  <span>Updated: {new Date(page.updatedAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

