import clientPromise from '../../../lib/mongodb';

// GET /api/products - Get all products
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const industry = searchParams.get('industry');
    const featured = searchParams.get('featured');
    const search = searchParams.get('search');

    const client = await clientPromise;
    const db = client.db("my-rags");
    const collection = db.collection("products");

    // Build filter object
    let filter = {};
    
    if (category) {
      filter.category = { $regex: category, $options: 'i' };
    }
    
    if (industry) {
      filter.industry = { $regex: industry, $options: 'i' };
    }
    
    if (featured === 'true') {
      filter.featured = true;
    }
    
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await collection.find(filter).toArray();

    return Response.json({
      success: true,
      data: products,
      total: products.length
    });

  } catch (error) {
    console.error('Database error:', error);
    return Response.json(
      { 
        success: false, 
        error: 'Failed to fetch products',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

// POST /api/products - Get single product by ID
export async function POST(request) {
  try {
    const body = await request.json();
    const { id } = body;

    const client = await clientPromise;
    const db = client.db("my-rags");
    const collection = db.collection("products");

    const product = await collection.findOne({ id: parseInt(id) });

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
    console.error('Database error:', error);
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
