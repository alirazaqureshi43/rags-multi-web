import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Carousel } from "@/components/ui/carousel"
import {
  Award,
  Phone,
  Recycle,
  Shield,
  Star,
  Truck,
  Users,
} from "lucide-react"

export default function HomePage() {
  const heroSlides = [
    {
      title: "GYM TOWELS",
      description: "Whether you run a gym, athletic facility, or health center, you'll find the durable towels you need in the sizes, colors, and thicknesses you need at All Rags.",
      buttonText: "VIEW PRODUCTS",
      backgroundImage: "/industrial-cleaning-equipment-warehouse-with-towel.png"
    },
    {
      title: "INDUSTRIAL CLEANING SUPPLIES",
      description: "Professional cleaning solutions for every industry. From microfiber cloths to heavy-duty rags, we have everything you need to keep your facility spotless.",
      buttonText: "SHOP NOW",
      backgroundImage: "/industrial-cleaning-supplies-warehouse-full-line.png"
    },
    {
      title: "ENVIRONMENTALLY FRIENDLY",
      description: "100% recycled materials keeping millions of pounds of textiles out of landfills each year. Sustainable cleaning solutions for a better tomorrow.",
      buttonText: "LEARN MORE",
      backgroundImage: "/textile-recycling-environmental-impact.png"
    },
    {
      title: "PREMIUM COTTON TOWELS",
      description: "High-quality cotton terry towels perfect for commercial use. Durable, absorbent, and available in bulk quantities for your business needs.",
      buttonText: "VIEW CATALOG",
      backgroundImage: "/premium-cotton-terry-towels.png"
    }
  ]

  return (
    <div className="min-h-screen bg-background">   
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-700">
        <Carousel slides={heroSlides} autoPlay={true} interval={6000} />
      </section>

      {/* Main Content Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="max-w-5xl mx-auto text-center px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6 sm:mb-8 leading-tight">
          In search of cotton rags, bar towels, or shop rags of any kind? You are at the universal solution!
          </h2>
          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg lg:text-xl max-w-4xl mx-auto">
          UNIRAGS provides a wide range of wiping cloths for every need — whether at work or at home. Our inventory includes colored and white knits, fleece, terry cloth, disposable paper, and microfiber rags, among others. From bulk orders to single boxes, we deliver quickly and reliably from our ten warehouses nationwide.
          </p>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 mb-12 sm:mb-16 md:mb-20">
            <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-0 shadow-lg">
              <div className="relative h-48 sm:h-64 md:h-80">
                <img
                  src="/colorful-cleaning-rags-and-towels-pile.png"
                  alt="Shop Our Online Products"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center">
                  <div className="text-center text-white p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-2 sm:mb-3">Shop Our Online Products</h3>
                    <p className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg opacity-90">We make it easy to order products online.</p>
                    <Button className="bg-[#0e2c58] cursor-pointer hover:bg-blue-700 text-primary-foreground px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base">
                      SHOP NOW
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] border-0 shadow-lg">
              <div className="relative h-48 sm:h-64 md:h-80">
                <img
                  src="/industrial-cleaning-supplies-warehouse-full-line.png"
                  alt="See Our Full Line of Products"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center">
                  <div className="text-center text-white p-4 sm:p-6">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold mb-2 sm:mb-3">See Our Full Line of Products</h3>
                    <p className="mb-4 sm:mb-6 text-sm sm:text-base md:text-lg opacity-90">View our full product line catalog.</p>
                    <Button className=" bg-[#0e2c58] cursor-pointer hover:bg-blue-700 text-accent-foreground px-4 sm:px-6 md:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base">
                      VIEW CATALOG
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Service Features */}
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <Card className="text-center p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md">
              <div className="bg-destructive/10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Badge className="bg-destructive text-destructive-foreground text-sm sm:text-base px-4 sm:px-6 py-1 sm:py-2 rounded-lg font-semibold">
                  SPECIAL
                </Badge>
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl mb-2 sm:mb-3">SPECIAL OFFERS</h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                View items on sale and get great discounts on bulk orders.
              </p>
              <Button
                variant="outline"
                className="border-destructive cursor-pointer text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent text-sm sm:text-base"
              >
                VIEW SPECIALS
              </Button>
            </Card>

            <Card className="text-center p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md">
              <div className="bg-primary/10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Phone className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl mb-2 sm:mb-3">CUSTOMER SERVICE</h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                Get fast, friendly customer service from our expert team.
              </p>
              <Button
                variant="outline"
                className="border-[#0e2c58] text-[#0e2c58] cursor-pointer hover:bg-[#0e2c58] 
                 hover:text-white bg-transparent text-sm sm:text-base"
              >
                CONTACT US
              </Button>
            </Card>

            <Card className="text-center p-6 sm:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-md">
              <div className="bg-accent/10 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Truck className="h-8 w-8 sm:h-10 sm:w-10 text-accent" />
              </div>
              <h3 className="font-serif font-bold text-lg sm:text-xl mb-2 sm:mb-3">FAST SHIPPING</h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                Save space and money with our efficient shipping solutions.
              </p>
              <Button
                variant="outline"
                className="border-[#0e2c58] text-[#0e2c58] cursor-pointer hover:bg-[#0e2c58] 
                 hover:text-white bg-transparent text-sm sm:text-base"
              >
                LEARN MORE
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">Featured Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { name: "COLORED COTTON RAGS", items: "15 Items", image: "colored cotton cleaning rags" },
              { name: "WHITE COTTON RAGS", items: "12 Items", image: "white cotton cleaning rags" },
              { name: "DISPOSABLE PAPER WIPERS", items: "8 Items", image: "disposable paper wipers" },
              { name: "MICROFIBER RAGS", items: "10 Items", image: "microfiber cleaning cloths" },
            ].map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-square">
                  <img
                    src={`/abstract-geometric-shapes.png?height=250&width=250&query=${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-3 sm:p-4 text-center">
                  <h3 className="font-bold text-xs sm:text-sm mb-1">{product.name}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">({product.items})</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Section */}
      <section className="py-12 sm:py-16 bg-slate-600 text-white text-center">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 font-heading">WE ARE AN ENVIRONMENTALLY FRIENDLY COMPANY</h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto">
            Our products are 100% recycled, keeping over twelve million pounds of textiles out of our landfills each
            year.
          </p>
          <Button variant="secondary" size="lg" className="bg-[#0e2c58] cursor-pointer hover:bg-blue-700 text-white text-sm sm:text-base">
            LEARN MORE
          </Button>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12 font-heading">Latest From Our Blog</h2>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "Exploring the Magic of Microfiber",
                date: "May 13, 2025",
                author: "Brad Grossman",
                image: "/microfiber-cleaning-cloths.png",
              },
              {
                title: "Can We Really Recycle Old Clothes Into New Rags?",
                date: "Apr 21, 2025",
                author: "Brad Grossman",
                image: "/recycled-clothing-into-rags.png",
              },
              {
                title: "Best Cleaning Rags for Schools and School Districts",
                date: "Mar 16, 2025",
                author: "Brad Grossman",
                image: "/school-cleaning-supplies.png",
              },
            ].map((post, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-video bg-gray-100 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-4 sm:p-6">
                  <h3 className="font-semibold mb-2 group-hover:text-[#0e2c58] transition-colors text-sm sm:text-base">{post.title}</h3>
                  <div className="flex items-center text-xs sm:text-sm text-gray-600 space-x-2 sm:space-x-4">
                    <span>{post.date}</span>
                    <span>{post.author}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

         {/* Trust Indicators */}
         <section className="py-12 sm:py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 md:gap-8 text-center">
            <div className="flex flex-col items-center group">
              <div className="bg-primary/10 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Truck className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
              </div>
              <h4 className="font-serif font-bold text-xs sm:text-sm">NATIONWIDE DELIVERY</h4>
            </div>
            <div className="flex flex-col items-center group">
              <div className="bg-accent/10 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h4 className="font-serif font-bold text-xs sm:text-sm">GREAT CUSTOMER SUPPORT</h4>
            </div>
            <div className="flex flex-col items-center group">
              <div className="bg-yellow-500/10 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-yellow-500/20 transition-colors duration-300">
                <Star className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600" />
              </div>
              <h4 className="font-serif font-bold text-xs sm:text-sm">GUARANTEED QUALITY</h4>
            </div>
            <div className="flex flex-col items-center group">
              <div className="bg-purple-500/10 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-purple-500/20 transition-colors duration-300">
                <Award className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
              </div>
              <h4 className="font-serif font-bold text-xs sm:text-sm">ENVIRONMENTALLY FRIENDLY</h4>
            </div>
            <div className="flex flex-col items-center group col-span-2 sm:col-span-1">
              <div className="bg-accent/10 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                <Recycle className="h-6 w-6 sm:h-8 sm:w-8 text-accent" />
              </div>
              <h4 className="font-serif font-bold text-xs sm:text-sm">100% RECYCLED</h4>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
