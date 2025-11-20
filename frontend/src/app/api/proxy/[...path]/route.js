import { NextResponse } from 'next/server';
import { getBackendUrl, normalizeDomain } from '@/lib/domain';

export async function GET(request, { params }) {
  return handleRequest(request, params, 'GET');
}

export async function POST(request, { params }) {
  return handleRequest(request, params, 'POST');
}

export async function PUT(request, { params }) {
  return handleRequest(request, params, 'PUT');
}

export async function DELETE(request, { params }) {
  return handleRequest(request, params, 'DELETE');
}

async function handleRequest(request, { path }, method) {
  try {
    const backendUrl = getBackendUrl();
    const pathString = Array.isArray(path) ? path.join('/') : path;
    const url = new URL(request.url);
    const searchParams = url.searchParams.toString();
    
    // Get domain from headers
    const host = request.headers.get('host') || 'localhost';
    const domain = normalizeDomain(host);
    
    // Build backend URL
    const backendPath = `/api/${pathString}${searchParams ? `?${searchParams}` : ''}`;
    const backendFullUrl = `${backendUrl}${backendPath}`;
    
    // Get request body if present
    let body = null;
    if (method !== 'GET' && method !== 'DELETE') {
      try {
        body = await request.text();
      } catch (e) {
        // No body
      }
    }
    
    // Forward request to backend
    const response = await fetch(backendFullUrl, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Tenant-Domain': domain,
        'Authorization': request.headers.get('authorization') || '',
      },
      body: body || undefined,
    });
    
    const data = await response.json();
    
    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { success: false, message: 'Proxy error' },
      { status: 500 }
    );
  }
}

