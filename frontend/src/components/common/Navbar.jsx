"use client"
import {
    Phone,
    ShoppingCart,
    Search,
    ChevronDown,
    Menu,
    X
  } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"

const Navbar = () => {
    const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false)
    const [isIndustryDropdownOpen, setIsIndustryDropdownOpen] = useState(false)
    const [isBlogDropdownOpen, setIsBlogDropdownOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [isSearching, setIsSearching] = useState(false)
    const [showSearchResults, setShowSearchResults] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const searchRef = useRef(null)
    const router = useRouter()

    // Debounced search function
    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (searchQuery.trim().length >= 2) {
                performSearch(searchQuery.trim())
            } else {
                setSearchResults([])
                setShowSearchResults(false)
            }
        }, 300)

        return () => clearTimeout(timeoutId)
    }, [searchQuery])

    // Close search results when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSearchResults(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const performSearch = async (query) => {
        if (!query.trim()) return

        setIsSearching(true)
        try {
            const response = await fetch(`/api/products?search=${encodeURIComponent(query)}`)
            const data = await response.json()
            
            if (data.success) {
                setSearchResults(data.data.slice(0, 5)) // Limit to 5 results
                setShowSearchResults(true)
            } else {
                setSearchResults([])
                setShowSearchResults(false)
            }
        } catch (error) {
            console.error('Search error:', error)
            setSearchResults([])
            setShowSearchResults(false)
        } finally {
            setIsSearching(false)
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            router.push(`/all-products?search=${encodeURIComponent(searchQuery.trim())}`)
            setShowSearchResults(false)
        }
    }

    const handleSearchKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch(e)
        }
    }

    const handleResultClick = (product) => {
        router.push(`/product/${product.id}`)
        setSearchQuery("")
        setShowSearchResults(false)
    }
  return (
    <>
    <div>
        <div className="bg-red-600 text-white text-center py-2 text-sm font-medium">
        Please email us for a quote on orders, minimum order is 10,000 kgs.
      </div>
         {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4">
          {/* Top Header */}
          <div className="flex justify-between items-center py-3">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Image 
                src="/logo-img.png" 
                alt="logo" 
                width={200} 
                height={200} 
                className="w-auto h-12 sm:h-16"
              />
            </div>

            {/* Right Side Links and Phone */}
            <div className="flex items-center space-x-2 sm:space-x-6">
              <div className="hidden md:flex space-x-4 text-sm text-gray-600">
                <Link href="/about-us" className="hover:text-[#0e2c58]">
                  About
                </Link>
                <Link href="/contact-us" className="hover:text-[#0e2c58]">
                  Contact Us
                </Link>
              </div>
              <div className="flex items-center text-[#0e2c58] font-semibold">
                <Phone className="w-4 h-4 mr-1 sm:mr-2" />
                <span className="text-sm sm:text-lg hidden sm:inline">CALL: 1.888.335.6439</span>
                <span className="text-sm sm:hidden">1.888.335.6439</span>
              </div>
            </div>
          </div>

         
        </div>
      </header>
    </div>
     {/* Main Navigation */}
     <nav className="border-t py-2 sm:py-4 sticky top-0 z-50 bg-white">
       <div className="container mx-auto px-4">
         {/* Desktop Navigation */}
         <div className="hidden lg:flex items-center justify-between">
           <div className="flex items-center space-x-6 xl:space-x-8">
             <Link href="/" className="font-semibold text-gray-800 hover:text-[#0e2c58] text-sm xl:text-sm">
               HOME
             </Link>
             <Link href="/all-products" className="font-semibold text-gray-800 hover:text-[#0e2c58] text-sm xl:text-sm">
               ALL PRODUCTS
             </Link>

             {/* Products by Category Dropdown */}
             <div className="relative">
               <button
                 className="flex items-center font-semibold text-gray-800 hover:text-[#0e2c58] text-sm xl:text-sm"
                 onMouseEnter={() => setIsProductsDropdownOpen(true)}
                 onMouseLeave={() => setIsProductsDropdownOpen(false)}
               >
                 PRODUCTS BY CATEGORY
                 <ChevronDown className="w-4 h-4 ml-1" />
               </button>
               {isProductsDropdownOpen && (
                 <div
                   className="absolute top-full left-0 bg-white border shadow-lg py-2 w-48 z-50"
                   onMouseEnter={() => setIsProductsDropdownOpen(true)}
                   onMouseLeave={() => setIsProductsDropdownOpen(false)}
                 >
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Industrial / Shop Rags
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Restaurant Towels
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Gym Towels
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Spill Containment
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Cleaning Rags
                   </Link>
                 </div>
               )}
             </div>

             {/* Products by Industry Dropdown */}
             <div className="relative">
               <button
                 className="flex items-center font-semibold text-gray-800 hover:text-primary text-sm xl:text-sm"
                 onMouseEnter={() => setIsIndustryDropdownOpen(true)}
                 onMouseLeave={() => setIsIndustryDropdownOpen(false)}
               >
                 PRODUCTS BY INDUSTRY
                 <ChevronDown className="w-4 h-4 ml-1" />
               </button>
               {isIndustryDropdownOpen && (
                 <div
                   className="absolute top-full left-0 bg-white border shadow-lg py-2 w-48 z-50"
                   onMouseEnter={() => setIsIndustryDropdownOpen(true)}
                   onMouseLeave={() => setIsIndustryDropdownOpen(false)}
                 >
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Automotive
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Manufacturing
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Healthcare
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Food Service
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Hospitality
                   </Link>
                 </div>
               )}
             </div>

             <Link href="#" className="font-semibold text-gray-800 hover:text-primary text-sm xl:text-base">
               SPECIALS
             </Link>
             <Link href="#" className="font-semibold text-gray-800 hover:text-primary text-sm xl:text-base">
               REQUEST A QUOTE
             </Link>

             {/* Blog Dropdown */}
             <div className="relative">
               <button
                 className="flex items-center font-semibold text-gray-800 hover:text-primary text-sm xl:text-base"
                 onMouseEnter={() => setIsBlogDropdownOpen(true)}
                 onMouseLeave={() => setIsBlogDropdownOpen(false)}
               >
                 BLOG
                 <ChevronDown className="w-4 h-4 ml-1" />
               </button>
               {isBlogDropdownOpen && (
                 <div
                   className="absolute top-full left-0 bg-white border shadow-lg py-2 w-48 z-50"
                   onMouseEnter={() => setIsBlogDropdownOpen(true)}
                   onMouseLeave={() => setIsBlogDropdownOpen(false)}
                 >
                   <Link  href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Industry News
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Product Updates
                   </Link>
                   <Link href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                     Tips & Guides
                   </Link>
                 </div>
               )}
             </div>
           </div>

           {/* Desktop Search */}
           <div className="flex items-center space-x-4">
             <div className="relative" ref={searchRef}>
               <form onSubmit={handleSearch} className="flex items-center">
                 <input
                   type="text"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   onKeyPress={handleSearchKeyPress}
                   placeholder="Search products..."
                   className="pl-10 pr-4 py-2 rounded-full bg-gray-100 
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-48 xl:w-64"
                 />
                 <button
                   type="submit"
                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#0e2c58] hover:text-blue-600 transition-colors"
                 >
                   <Search className="w-5 h-5" />
                 </button>
               </form>
               
               {/* Search Results Dropdown */}
               {showSearchResults && (
                 <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
                   {isSearching ? (
                     <div className="p-4 text-center text-gray-500">
                       <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#0e2c58] mx-auto"></div>
                       <p className="mt-2">Searching...</p>
                     </div>
                   ) : searchResults.length > 0 ? (
                     <div>
                       {searchResults.map((product) => (
                         <div
                           key={product.id}
                           onClick={() => handleResultClick(product)}
                           className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                         >
                           <div className="flex items-center space-x-3">
                             {product.image && (
                               <div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                                 <Image
                                   src={product.image}
                                   alt={product.name}
                                   width={48}
                                   height={48}
                                   className="w-full h-full object-cover"
                                 />
                               </div>
                             )}
                             <div className="flex-1 min-w-0">
                               <h4 className="text-sm font-medium text-gray-900 truncate">
                                 {product.name}
                               </h4>
                               <p className="text-xs text-gray-500 truncate">
                                 {product.category}
                               </p>
                               {product.price && (
                                 <p className="text-xs font-medium text-[#0e2c58]">
                                   ${product.price}
                                 </p>
                               )}
                             </div>
                           </div>
                         </div>
                       ))}
                       <div className="p-3 border-t border-gray-100">
                         <button
                           onClick={handleSearch}
                           className="w-full text-sm text-[#0e2c58] hover:text-blue-600 font-medium"
                         >
                           View all results for "{searchQuery}"
                         </button>
                       </div>
                     </div>
                   ) : searchQuery.trim().length >= 2 ? (
                     <div className="p-4 text-center text-gray-500">
                       <p>No products found</p>
                     </div>
                   ) : null}
                 </div>
               )}
             </div>
           </div>
         </div>

         {/* Mobile Navigation */}
         <div className="lg:hidden flex items-center justify-between">
           {/* Mobile Search */}
           <div className="flex-1 max-w-xs mr-4">
             <div className="relative" ref={searchRef}>
               <form onSubmit={handleSearch} className="flex items-center">
                 <input
                   type="text"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   onKeyPress={handleSearchKeyPress}
                   placeholder="Search..."
                   className="pl-8 pr-4 py-2 rounded-full bg-gray-100 
                   focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full text-sm"
                 />
                 <button
                   type="submit"
                   className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#0e2c58] hover:text-blue-600 transition-colors"
                 >
                   <Search className="w-4 h-4" />
                 </button>
               </form>
               
               {/* Mobile Search Results Dropdown */}
               {showSearchResults && (
                 <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                   {isSearching ? (
                     <div className="p-3 text-center text-gray-500">
                       <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0e2c58] mx-auto"></div>
                       <p className="mt-1 text-xs">Searching...</p>
                     </div>
                   ) : searchResults.length > 0 ? (
                     <div>
                       {searchResults.map((product) => (
                         <div
                           key={product.id}
                           onClick={() => handleResultClick(product)}
                           className="p-2 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                         >
                           <div className="flex items-center space-x-2">
                             {product.image && (
                               <div className="w-8 h-8 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                                 <Image
                                   src={product.image}
                                   alt={product.name}
                                   width={32}
                                   height={32}
                                   className="w-full h-full object-cover"
                                 />
                               </div>
                             )}
                             <div className="flex-1 min-w-0">
                               <h4 className="text-xs font-medium text-gray-900 truncate">
                                 {product.name}
                               </h4>
                               <p className="text-xs text-gray-500 truncate">
                                 {product.category}
                               </p>
                               {product.price && (
                                 <p className="text-xs font-medium text-[#0e2c58]">
                                   ${product.price}
                                 </p>
                               )}
                             </div>
                           </div>
                         </div>
                       ))}
                       <div className="p-2 border-t border-gray-100">
                         <button
                           onClick={handleSearch}
                           className="w-full text-xs text-[#0e2c58] hover:text-blue-600 font-medium"
                         >
                           View all results for "{searchQuery}"
                         </button>
                       </div>
                     </div>
                   ) : searchQuery.trim().length >= 2 ? (
                     <div className="p-3 text-center text-gray-500">
                       <p className="text-xs">No products found</p>
                     </div>
                   ) : null}
                 </div>
               )}
             </div>
           </div>

           {/* Mobile Menu Button */}
           <button
             onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
             className="p-2 text-gray-600 hover:text-[#0e2c58] transition-colors"
           >
             {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
           </button>
         </div>

         {/* Mobile Menu */}
         {isMobileMenuOpen && (
           <div className="lg:hidden mt-4 bg-white border-t">
             <div className="py-4 space-y-2">
               <Link 
                 href="/" 
                 className="block px-4 py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 onClick={() => setIsMobileMenuOpen(false)}
               >
                 HOME
               </Link>
               <Link 
                 href="/all-products" 
                 className="block px-4 py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 onClick={() => setIsMobileMenuOpen(false)}
               >
                 ALL PRODUCTS
               </Link>
               
               {/* Mobile Products by Category */}
               <div className="px-4">
                 <button
                   onClick={() => setIsProductsDropdownOpen(!isProductsDropdownOpen)}
                   className="flex items-center justify-between w-full py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 >
                   PRODUCTS BY CATEGORY
                   <ChevronDown className={`w-4 h-4 transition-transform ${isProductsDropdownOpen ? 'rotate-180' : ''}`} />
                 </button>
                 {isProductsDropdownOpen && (
                   <div className="ml-4 mt-2 space-y-1">
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Industrial / Shop Rags
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Restaurant Towels
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Gym Towels
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Spill Containment
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Cleaning Rags
                     </Link>
                   </div>
                 )}
               </div>

               {/* Mobile Products by Industry */}
               <div className="px-4">
                 <button
                   onClick={() => setIsIndustryDropdownOpen(!isIndustryDropdownOpen)}
                   className="flex items-center justify-between w-full py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 >
                   PRODUCTS BY INDUSTRY
                   <ChevronDown className={`w-4 h-4 transition-transform ${isIndustryDropdownOpen ? 'rotate-180' : ''}`} />
                 </button>
                 {isIndustryDropdownOpen && (
                   <div className="ml-4 mt-2 space-y-1">
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Automotive
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Manufacturing
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Healthcare
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Food Service
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Hospitality
                     </Link>
                   </div>
                 )}
               </div>

               <Link 
                 href="#" 
                 className="block px-4 py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 onClick={() => setIsMobileMenuOpen(false)}
               >
                 SPECIALS
               </Link>
               <Link 
                 href="#" 
                 className="block px-4 py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 onClick={() => setIsMobileMenuOpen(false)}
               >
                 REQUEST A QUOTE
               </Link>

               {/* Mobile Blog */}
               <div className="px-4">
                 <button
                   onClick={() => setIsBlogDropdownOpen(!isBlogDropdownOpen)}
                   className="flex items-center justify-between w-full py-2 text-gray-800 hover:text-[#0e2c58] font-semibold"
                 >
                   BLOG
                   <ChevronDown className={`w-4 h-4 transition-transform ${isBlogDropdownOpen ? 'rotate-180' : ''}`} />
                 </button>
                 {isBlogDropdownOpen && (
                   <div className="ml-4 mt-2 space-y-1">
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Industry News
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Product Updates
                     </Link>
                     <Link href="#" className="block py-1 text-sm text-gray-600 hover:text-[#0e2c58]">
                       Tips & Guides
                     </Link>
                   </div>
                 )}
               </div>

               {/* Mobile Contact Links */}
               <div className="px-4 pt-4 border-t border-gray-200">
                 <Link 
                   href="/about-us" 
                   className="block py-2 text-sm text-gray-600 hover:text-[#0e2c58]"
                   onClick={() => setIsMobileMenuOpen(false)}
                 >
                   About Us
                 </Link>
                 <Link 
                   href="/contact-us" 
                   className="block py-2 text-sm text-gray-600 hover:text-[#0e2c58]"
                   onClick={() => setIsMobileMenuOpen(false)}
                 >
                   Contact Us
                 </Link>
               </div>
             </div>
           </div>
         )}
       </div>
     </nav>
   </>
  )
}

export default Navbar