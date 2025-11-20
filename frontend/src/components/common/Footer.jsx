
import { Separator } from "@/components/ui/separator"
import {
  Phone,
  Mail,
  MapPin,
  Truck,
  Recycle,
  Users,
  Award,
  CheckCircle,
} from "lucide-react"
import { Button } from "../ui/button"
import Image from "next/image"

const Footer = () => {
  return (
    <div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 sm:py-12">
     
        <div className="container mx-auto px-4 sm:px-6">
        
   
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Contact Info */}
            <div className="sm:col-span-2 md:col-span-1">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Contact Us</h3>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                  <span>
                    All Alabama Road
                    <br />
                    Brookshire, TX 77423
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>Toll Free: 1.888.335.6439</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span>info@allrags.com</span>
                </div>
              </div>
            </div>

            {/* Our Quality Guarantee */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Our Quality Guarantee</h3>
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-600 rounded-full flex items-center justify-center mb-3 sm:mb-4">
                <Award className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <p className="text-xs sm:text-sm text-gray-300">
                We guarantee the quality of our products and stand behind every order.
              </p>
            </div>

            {/* Keep Informed */}
            <div>
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Keep Informed</h3>
              <p className="text-xs sm:text-sm text-gray-300 mb-3 sm:mb-4">
                Stay up to date with the latest news, product updates and special promotions.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="text-white border-white hover:bg-white cursor-pointer hover:text-gray-800 bg-transparent text-xs sm:text-sm"
              >
                Subscribe
              </Button>
            </div>

            <div>
              <h3 className="font-bold text-base sm:text-lg mb-3 sm:mb-4">Quick Links</h3>
              <div className="space-y-2 text-gray-300">
                <a href="#" className="block hover:text-white text-xs sm:text-sm">
                  About Us
                </a>
                <a href="#" className="block hover:text-white text-xs sm:text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="block hover:text-white text-xs sm:text-sm">
                  Terms of Service
                </a>
                <a href="#" className="block hover:text-white text-xs sm:text-sm">
                  Shipping Info
                </a>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
            <Image 
              src="/logo-img-white.png" 
              alt="logo" 
              className="w-auto h-8 sm:h-12 md:h-16" 
              width={280} 
              height={280} 
            />
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
              <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <Image src="/insta.svg" alt="insta" width={20} height={20} className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <Image src="/sc.svg" alt="sc" width={20} height={20} className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>
          
          <Separator className="my-6 sm:my-8 bg-gray-600" />

          <div className="flex justify-center items-center text-center text-xs sm:text-sm text-gray-400">
            <p className="text-center">
              &copy; 2025 UNIRAGS. All Rights Reserved. | The universal solution for all your cleaning needs.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer