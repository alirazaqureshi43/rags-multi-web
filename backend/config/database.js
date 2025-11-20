import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';

// Connection pool for main database (stores site configurations)
let mainConnection = null;

export const connectToMongoDB = async () => {
  console.log('Connecting to MongoDB...');
  try {
    if (!mainConnection) {
      mainConnection = await mongoose.connect(MONGODB_URI, {
        dbName: 'cms_main',
      });
      console.log('Connected to main MongoDB database');
    }
    return mainConnection;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

// Get connection for a specific tenant database
export const getTenantConnection = async (domain) => {
  try {
    // Normalize domain (remove protocol, www, etc.)
    const normalizedDomain = normalizeDomain(domain);
    const dbName = `cms_${normalizedDomain.replace(/\./g, '_')}`;
    
    // Create a new connection for this tenant
    const connection = await mongoose.createConnection(MONGODB_URI, {
      dbName: dbName,
    });
    
    return connection;
  } catch (error) {
    console.error(`Error connecting to tenant database for ${domain}:`, error);
    throw error;
  }
};

// Normalize domain name
export const normalizeDomain = (domain) => {
  if (!domain) return 'localhost';
  
  // Remove protocol
  domain = domain.replace(/^https?:\/\//, '');
  
  // Remove www
  domain = domain.replace(/^www\./, '');
  
  // Remove port
  domain = domain.split(':')[0];
  
  // Remove trailing slash
  domain = domain.replace(/\/$/, '');
  
  return domain.toLowerCase();
};

// Get model for a specific tenant
export const getTenantModel = async (domain, modelName, schema) => {
  const connection = await getTenantConnection(domain);
  
  // Check if model already exists
  if (connection.models[modelName]) {
    return connection.models[modelName];
  }
  
  // Create and return model
  return connection.model(modelName, schema);
};

