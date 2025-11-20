"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { normalizeDomain } from "@/lib/domain"
import { postApi } from "@/lib/api-client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Edit, Trash2 } from "lucide-react"

export default function PostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const domain = normalizeDomain(window.location.hostname)
        const response = await postApi.getAll(domain)
        if (response.success) {
          setPosts(response.data)
        }
      } catch (error) {
        console.error("Error fetching posts:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this post?")) return

    try {
      const domain = normalizeDomain(window.location.hostname)
      const response = await postApi.delete(domain, id)
      if (response.success) {
        setPosts(posts.filter((post) => post._id !== id))
      }
    } catch (error) {
      console.error("Error deleting post:", error)
      alert("Failed to delete post")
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
        <h1 className="text-3xl font-bold">Posts</h1>
        <Link href="/admin/posts/new">
          <Button className="bg-[#0e2c58] hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            New Post
          </Button>
        </Link>
      </div>

      <div className="grid gap-4">
        {posts.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-gray-500">
              No posts found. Create your first post!
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post._id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{post.title}</CardTitle>
                    <p className="text-sm text-gray-500 mt-1">/{post.slug}</p>
                  </div>
                  <div className="flex space-x-2">
                    <Link href={`/admin/posts/${post._id}`}>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(post._id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 line-clamp-2">{post.excerpt || post.content}</p>
                <div className="flex items-center space-x-4 mt-4 text-xs text-gray-500">
                  <span>Status: {post.isPublished ? "Published" : "Draft"}</span>
                  <span>Category: {post.category || "Uncategorized"}</span>
                  <span>Updated: {new Date(post.updatedAt).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

