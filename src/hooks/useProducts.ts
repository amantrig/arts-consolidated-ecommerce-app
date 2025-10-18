'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchProducts, fetchProductsByPage, fetchProductById, searchProducts } from '@/utils/api';

// Query keys
export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (page: number, pageSize: number) => [...productKeys.lists(), page, pageSize] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  search: (query: string) => [...productKeys.all, 'search', query] as const,
};

// Hooks
export function useProducts(limit: number = 30, skip: number = 0) {
  return useQuery({
    queryKey: productKeys.list(Math.floor(skip / limit) + 1, limit),
    queryFn: () => fetchProducts(limit, skip),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useProductsByPage(page: number = 1, pageSize: number = 20) {
  return useQuery({
    queryKey: productKeys.list(page, pageSize),
    queryFn: () => fetchProductsByPage(page, pageSize),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProductById(id),
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled: !!id, // Only run query if id exists
  });
}

export function useSearchProducts(query: string) {
  return useQuery({
    queryKey: productKeys.search(query),
    queryFn: () => searchProducts(query),
    enabled: !!query && query.length > 0, // Only search if query exists
    staleTime: 2 * 60 * 1000, // 2 minutes (searches change more frequently)
  });
}
