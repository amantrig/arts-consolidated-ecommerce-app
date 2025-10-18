import { Product, ProductsResponse } from '@/types';

const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(limit: number = 30, skip: number = 0): Promise<ProductsResponse> {
  try {
    const url = new URL(`${BASE_URL}/products`);
    url.searchParams.set('limit', limit.toString());
    url.searchParams.set('skip', skip.toString());
    
    const response = await fetch(url.toString());
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw new Error('Failed to fetch products');
  }
}

// Helper function for page-based pagination
export async function fetchProductsByPage(page: number = 1, pageSize: number = 30): Promise<ProductsResponse> {
  const skip = (page - 1) * pageSize;
  return fetchProducts(pageSize, skip);
}

// Utility to calculate pagination info from ProductsResponse
export function getPaginationInfo(response: ProductsResponse, currentPage: number = 1): import('@/types').PaginationInfo {
  const { total, limit, skip } = response;
  const totalPages = Math.ceil(total / limit);
  const calculatedCurrentPage = Math.floor(skip / limit) + 1;
  
  return {
    currentPage: calculatedCurrentPage,
    totalPages,
    totalItems: total,
    itemsPerPage: limit,
    hasNextPage: calculatedCurrentPage < totalPages,
    hasPreviousPage: calculatedCurrentPage > 1,
  };
}

export async function fetchProductById(id: string): Promise<Product> {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw new Error('Failed to fetch product details');
  }
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  try {
    const response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error searching products:', error);
    throw new Error('Failed to search products');
  }
}
