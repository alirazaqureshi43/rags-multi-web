"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  User,
  ArrowRight,
} from "lucide-react"

export default function BlogPage() {

  const blogPosts = [
    {
      id: 1,
      title: "Exploring the Magic of Microfiber",
      excerpt:
        "Discover why microfiber cloths are revolutionizing the cleaning industry with their superior absorbency and durability.",
      date: "May 13, 2025",
      author: "Brad Grossman",
      image: "/microfiber-cleaning-cloths.png",
      category: "Product Updates",
      featured: true,
    },
    {
      id: 2,
      title: "Can We Really Recycle Old Clothes Into New Rags?",
      excerpt: "Learn about our sustainable process of converting textile waste into high-quality cleaning rags.",
      date: "Apr 21, 2025",
      author: "Brad Grossman",
      image: "/recycled-clothing-into-rags.png",
      category: "Industry News",
      featured: true,
    },
    {
      id: 3,
      title: "Best Cleaning Rags for Schools and School Districts",
      excerpt: "A comprehensive guide to choosing the right cleaning supplies for educational facilities.",
      date: "Mar 16, 2025",
      author: "Brad Grossman",
      image: "/school-cleaning-supplies.png",
      category: "Tips & Guides",
      featured: true,
    },
    {
      id: 4,
      title: "Industrial Cleaning: Choosing the Right Absorbent Materials",
      excerpt: "Understanding different absorbent materials and their applications in industrial settings.",
      date: "Feb 28, 2025",
      author: "Sarah Johnson",
      image: "/industrial-cleaning-materials.png",
      category: "Tips & Guides",
    },
    {
      id: 5,
      title: "The Environmental Impact of Textile Recycling",
      excerpt: "How recycling textiles into cleaning rags helps reduce landfill waste and environmental impact.",
      date: "Feb 15, 2025",
      author: "Mike Chen",
      image: "/textile-recycling-environmental-impact.png",
      category: "Industry News",
    },
    {
      id: 6,
      title: "Maintenance Tips for Commercial Cleaning Equipment",
      excerpt: "Essential maintenance practices to extend the life of your commercial cleaning equipment.",
      date: "Jan 30, 2025",
      author: "Lisa Rodriguez",
      image: "/commercial-cleaning-equipment-maintenance.png",
      category: "Tips & Guides",
    },
    {
      id: 7,
      title: "New Product Launch: Premium Cotton Terry Towels",
      excerpt: "Introducing our latest line of premium cotton terry towels designed for heavy-duty applications.",
      date: "Jan 15, 2025",
      author: "Brad Grossman",
      image: "/premium-cotton-terry-towels.png",
      category: "Product Updates",
    },
    {
      id: 8,
      title: "Healthcare Facility Cleaning: Best Practices and Standards",
      excerpt: "Essential guidelines for maintaining cleanliness and hygiene standards in healthcare environments.",
      date: "Dec 20, 2024",
      author: "Dr. Amanda White",
      image: "/healthcare-facility-cleaning.png",
      category: "Tips & Guides",
    },
  ]

  const categories = [
    { name: "All Posts", count: 8 },
    { name: "Industry News", count: 2 },
    { name: "Product Updates", count: 2 },
    { name: "Tips & Guides", count: 4 },
  ]

  return (
    <div className="min-h-screen bg-background">

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm text-gray-600">
            <a href="/" className="hover:text-primary">
              Home
            </a>
            <span className="mx-2">/</span>
            <span className="text-gray-800">Blog</span>
          </div>
        </div>
      </div>

      {/* Blog Header */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4 font-heading">Industry Insights & Updates</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay informed with the latest news, product updates, and expert tips from the cleaning industry.
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar */}
            <div className="lg:w-1/4">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <a
                      key={index}
                      href="#"
                      className="flex justify-between items-center py-2 px-3 rounded hover:bg-gray-50 text-gray-700 hover:text-primary transition-colors"
                    >
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-500">({category.count})</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-primary/5 p-6 rounded-lg mt-8">
                <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Subscribe to our newsletter for the latest industry insights and product updates.
                </p>
                <Button className="w-full">Subscribe Now</Button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:w-3/4">
              {/* Featured Posts */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {blogPosts
                    .filter((post) => post.featured)
                    .map((post) => (
                      <Card key={post.id} className="group hover:shadow-lg transition-shadow">
                        <div className="aspect-video bg-gray-100 overflow-hidden">
                          <img
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <CardContent className="p-6">
                          <Badge variant="secondary" className="mb-3">
                            {post.category}
                          </Badge>
                          <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center">
                                <Calendar className="w-3 h-3 mr-1" />
                                <span>{post.date}</span>
                              </div>
                              <div className="flex items-center">
                                <User className="w-3 h-3 mr-1" />
                                <span>{post.author}</span>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm" className="p-0 h-auto text-primary">
                              Read More <ArrowRight className="w-3 h-3 ml-1" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>

              {/* All Posts */}
              <div>
                <h2 className="text-2xl font-bold mb-6">All Articles</h2>
                <div className="space-y-6">
                  {blogPosts.map((post) => (
                    <Card key={post.id} className="group hover:shadow-lg transition-shadow">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-1/3 aspect-video md:aspect-square bg-gray-100 overflow-hidden">
                          <img
                            src={post.image || "/placeholder.svg"}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <CardContent className="md:w-2/3 p-6">
                          <div className="flex items-center justify-between mb-3">
                            <Badge variant="secondary">{post.category}</Badge>
                            {post.featured && <Badge variant="default">Featured</Badge>}
                          </div>
                          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-gray-600 mb-4">{post.excerpt}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                <span>{post.date}</span>
                              </div>
                              <div className="flex items-center">
                                <User className="w-4 h-4 mr-1" />
                                <span>{post.author}</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              Read More <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-12">
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" disabled>
                      Previous
                    </Button>
                    <Button variant="default" size="sm">
                      1
                    </Button>
                    <Button variant="outline" size="sm">
                      2
                    </Button>
                    <Button variant="outline" size="sm">
                      3
                    </Button>
                    <Button variant="outline" size="sm">
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
