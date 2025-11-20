"use client"

import { useEffect, useState } from "react"
import { normalizeDomain } from "@/lib/domain"
import { siteApi, pageApi, postApi, productApi } from "@/lib/api-client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, BookOpen, Package, Globe } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    pages: 0,
    posts: 0,
    products: 0,
    site: null,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const domain = normalizeDomain(window.location.hostname)
        
        const [siteRes, pagesRes, postsRes, productsRes] = await Promise.all([
          siteApi.getByDomain(domain).catch(() => ({ success: false })),
          pageApi.getAll(domain).catch(() => ({ success: false, data: [] })),
          postApi.getAll(domain).catch(() => ({ success: false, data: [] })),
          productApi.getAll(domain).catch(() => ({ success: false, data: [] })),
        ])

        setStats({
          pages: pagesRes.success ? pagesRes.data.length : 0,
          posts: postsRes.success ? postsRes.data.length : 0,
          products: productsRes.success ? productsRes.data.length : 0,
          site: siteRes.success ? siteRes.data : null,
        })
      } catch (error) {
        console.error("Error fetching stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      
      {stats.site && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Globe className="w-5 h-5" />
              <span>Current Site</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">{stats.site.name}</p>
            <p className="text-sm text-gray-600">{stats.site.domain}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Pages</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.pages}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5" />
              <span>Posts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.posts}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="w-5 h-5" />
              <span>Products</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{stats.products}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

