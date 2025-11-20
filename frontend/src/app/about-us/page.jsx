"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Truck,
  Recycle,
  Users,
  Award,
  Factory,
  Globe,
  Shield,
  Clock,
} from "lucide-react"

export default function AboutPage() {

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-3 sm:py-4">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center text-xs sm:text-sm text-gray-600">
            <a href="/" className="hover:text-primary">
              Home
            </a>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium">About</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-slate-900 to-slate-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 font-heading">About All Rags</h1>
          <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in industrial cleaning supplies for over two decades. We provide high-quality,
            environmentally-friendly cleaning solutions to businesses nationwide.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 font-heading">Our Story</h2>
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                Founded in 2003, All Rags began as a small family business with a simple mission: to provide businesses
                with reliable, high-quality cleaning supplies while promoting environmental sustainability through
                recycling.
              </p>
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6 leading-relaxed">
                Today, we've grown to become one of the nation's leading suppliers of industrial cleaning rags and
                towels, serving thousands of customers across multiple industries from our ten strategically located
                warehouses.
              </p>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                Our commitment to quality, customer service, and environmental responsibility remains at the heart of
                everything we do.
              </p>
            </div>
            <div className="relative order-first md:order-last">
              <img
                src="/industrial-warehouse-with-cleaning-supplies-and-wo.png"
                alt="All Rags warehouse facility"
                className="rounded-lg shadow-lg w-full h-64 sm:h-80 md:h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 font-heading">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <Card className="text-center p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Quality Assurance</h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Every product meets our rigorous quality standards before reaching your facility.
              </p>
            </Card>

            <Card className="text-center p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Recycle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Environmental Responsibility</h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                We recycle over 12 million pounds of textiles annually, keeping them out of landfills.
              </p>
            </Card>

            <Card className="text-center p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Customer Focus</h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Your success is our priority. We provide personalized service and support.
              </p>
            </Card>

            <Card className="text-center p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3">Reliable Service</h3>
              <p className="text-gray-600 text-xs sm:text-sm">
                Fast shipping and consistent availability from our nationwide warehouse network.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16 bg-slate-600 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 font-heading">By the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">20+</div>
              <div className="text-sm sm:text-base md:text-lg">Years in Business</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">10</div>
              <div className="text-sm sm:text-base md:text-lg">Warehouse Locations</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">5000+</div>
              <div className="text-sm sm:text-base md:text-lg">Satisfied Customers</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2">12M</div>
              <div className="text-sm sm:text-base md:text-lg">Pounds Recycled Annually</div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 font-heading">Industries We Serve</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Manufacturing & Industrial",
                description: "Heavy-duty cleaning solutions for factories, warehouses, and production facilities.",
                icon: Factory,
              },
              {
                title: "Healthcare & Medical",
                description: "Sterile, high-quality cleaning supplies for hospitals, clinics, and medical facilities.",
                icon: Shield,
              },
              {
                title: "Hospitality & Food Service",
                description:
                  "Restaurant-grade towels and cleaning rags for kitchens, hotels, and dining establishments.",
                icon: Users,
              },
              {
                title: "Automotive",
                description: "Specialized cleaning cloths for auto shops, dealerships, and detailing services.",
                icon: Truck,
              },
              {
                title: "Fitness & Recreation",
                description: "Durable gym towels and cleaning supplies for fitness centers and sports facilities.",
                icon: Award,
              },
              {
                title: "Education",
                description:
                  "Cost-effective cleaning solutions for schools, universities, and educational institutions.",
                icon: Globe,
              },
            ].map((industry, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <industry.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3">{industry.title}</h3>
                <p className="text-gray-600 text-sm">{industry.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6 font-heading">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust All Rags for their cleaning supply needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              REQUEST A QUOTE
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
            >
              VIEW PRODUCTS
            </Button>
          </div>
        </div>
      </section>

    </div>
  )
}
