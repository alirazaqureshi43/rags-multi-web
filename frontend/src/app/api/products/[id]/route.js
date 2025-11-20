// Sample product data (same as in /api/products/route.js)
const products = [
  {
    id: 1,
    name: "Industrial Shop Rags - Premium Cotton",
    category: "Industrial / Shop Rags",
    industry: "Manufacturing",
    price: 45.99,
    unit: "per 50 lbs",
    description: "High-quality cotton rags perfect for industrial cleaning and maintenance. Absorbent and durable for heavy-duty use.",
    image: "/industrial-cleaning-materials.png",
    features: [
      "100% cotton material",
      "Highly absorbent",
      "Perfect for grease and oil cleanup",
      "Reusable and washable",
      "Available in various sizes"
    ],
    specifications: {
      material: "100% Cotton",
      weight: "50 lbs per bundle",
      size: "12\" x 12\" average",
      color: "Assorted (white, gray, blue)",
      absorbency: "High"
    },
    inStock: true,
    featured: true
  },
  {
    id: 2,
    name: "Restaurant Kitchen Towels",
    category: "Restaurant Towels",
    industry: "Food Service",
    price: 32.99,
    unit: "per 25 lbs",
    description: "Professional-grade kitchen towels designed for restaurant use. Fast-drying and lint-free for food service environments.",
    image: "/restaurant-cleaning-supplies.png",
    features: [
      "Lint-free material",
      "Fast-drying",
      "Food-safe",
      "Professional grade",
      "Bulk packaging"
    ],
    specifications: {
      material: "Premium Cotton Blend",
      weight: "25 lbs per bundle",
      size: "16\" x 24\"",
      color: "White",
      absorbency: "Medium-High"
    },
    inStock: true,
    featured: false
  },
  {
    id: 3,
    name: "Gym Towels - Athletic Grade",
    category: "Gym Towels",
    industry: "Hospitality",
    price: 28.99,
    unit: "per 30 lbs",
    description: "Athletic-grade towels perfect for gyms and fitness centers. Quick-drying and durable for high-traffic environments.",
    image: "/gym-cleaning-supplies.png",
    features: [
      "Quick-drying fabric",
      "Anti-bacterial treatment",
      "Durable construction",
      "Bulk pricing",
      "Easy maintenance"
    ],
    specifications: {
      material: "Microfiber Blend",
      weight: "30 lbs per bundle",
      size: "12\" x 18\"",
      color: "Gray/White",
      absorbency: "High"
    },
    inStock: true,
    featured: true
  },
  {
    id: 4,
    name: "Spill Containment Mats",
    category: "Spill Containment",
    industry: "Automotive",
    price: 89.99,
    unit: "per set",
    description: "Heavy-duty spill containment mats for automotive and industrial use. Absorbs oil, grease, and chemical spills.",
    image: "/spill-containment-equipment.png",
    features: [
      "Chemical resistant",
      "Oil-absorbing material",
      "Heavy-duty construction",
      "Easy cleanup",
      "Reusable"
    ],
    specifications: {
      material: "Polypropylene",
      weight: "15 lbs per mat",
      size: "4' x 6'",
      color: "Gray",
      absorbency: "Very High"
    },
    inStock: true,
    featured: false
  },
  {
    id: 5,
    name: "Microfiber Cleaning Cloths",
    category: "Cleaning Rags",
    industry: "Healthcare",
    price: 38.99,
    unit: "per 100 pieces",
    description: "Professional microfiber cleaning cloths for healthcare facilities. Lint-free and highly effective for medical environments.",
    image: "/microfiber-cleaning-cloths.png",
    features: [
      "Lint-free microfiber",
      "Hospital-grade quality",
      "Highly absorbent",
      "Washable and reusable",
      "Color-coded options"
    ],
    specifications: {
      material: "80/20 Polyester/Polyamide",
      weight: "2 lbs per 100 pieces",
      size: "16\" x 16\"",
      color: "Blue/Green/Red",
      absorbency: "Very High"
    },
    inStock: true,
    featured: true
  },
  {
    id: 6,
    name: "Premium Cotton Terry Towels",
    category: "Restaurant Towels",
    industry: "Food Service",
    price: 55.99,
    unit: "per 40 lbs",
    description: "Premium cotton terry towels for high-end restaurants and hospitality. Soft, absorbent, and professional quality.",
    image: "/premium-cotton-terry-towels.png",
    features: [
      "Premium cotton terry",
      "Soft and absorbent",
      "Professional appearance",
      "Durable construction",
      "Bulk packaging"
    ],
    specifications: {
      material: "100% Cotton Terry",
      weight: "40 lbs per bundle",
      size: "18\" x 28\"",
      color: "White",
      absorbency: "Very High"
    },
    inStock: true,
    featured: false
  }
];

// GET /api/products/[id] - Get single product by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;
    const productId = parseInt(id);

    const product = products.find(p => p.id === productId);

    if (!product) {
      return Response.json(
        { 
          success: false, 
          error: 'Product not found' 
        },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: product
    });

  } catch (error) {
    return Response.json(
      { 
        success: false, 
        error: 'Failed to fetch product',
        message: error.message 
      },
      { status: 500 }
    );
  }
}
