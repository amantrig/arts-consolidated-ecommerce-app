'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Container, 
  Grid, 
  Typography, 
  CircularProgress, 
  Box, 
  Alert,
  TextField,
  InputAdornment,
  Pagination,
  Stack,
  Chip,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { Product, ProductsResponse, PaginationInfo } from '@/types';
import { fetchProducts, fetchProductsByPage, searchProducts, getPaginationInfo } from '@/utils/api';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [paginationInfo, setPaginationInfo] = useState<PaginationInfo | null>(null);
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);
  
  const itemsPerPage = 30;

  useEffect(() => {
    loadProducts(currentPage);
  }, [currentPage]);

  const loadProducts = useCallback(async (page: number = 1) => {
    try {
      // Show main loading for initial load, page loading for pagination
      if (page === 1) {
        setLoading(true);
      } else {
        setPageLoading(true);
      }
      setError(null);
      setIsSearchMode(false);
      const response = await fetchProductsByPage(page, itemsPerPage);
      setProducts(response.products);
      setPaginationInfo(getPaginationInfo(response, page));
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
      setPageLoading(false);
    }
  }, [itemsPerPage]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setIsSearchMode(false);
      setCurrentPage(1);
      loadProducts(1);
      return;
    }

    try {
      setSearchLoading(true);
      setError(null);
      setIsSearchMode(true);
      const response = await searchProducts(query);
      setProducts(response.products);
      setPaginationInfo(getPaginationInfo(response, 1));
      setCurrentPage(1);
    } catch (err) {
      setError('Failed to search products. Please try again.');
      console.error('Error searching products:', err);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const query = event.target.value;
    setSearchQuery(query);
  };

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      handleSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, page: number) => {
    if (pageLoading) return; // Prevent page changes while loading
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
          Welcome to Our Store
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
          Discover amazing products at great prices
        </Typography>
        
        <Box sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {searchLoading ? <CircularProgress size={20} /> : <Search />}
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              },
            }}
          />
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Results Summary */}
      {paginationInfo && !loading && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body1" color="text.secondary">
              Showing {products.length} of {paginationInfo.totalItems} products
              {isSearchMode && searchQuery && (
                <span> for &quot;{searchQuery}&quot;</span>
              )}
            </Typography>
            {isSearchMode && (
              <Chip 
                icon={<FilterList />}
                label="Search Results" 
                variant="outlined" 
                size="small" 
                color="primary"
              />
            )}
          </Stack>
          {!isSearchMode && (
            <Typography variant="body2" color="text.secondary">
              Page {paginationInfo.currentPage} of {paginationInfo.totalPages}
            </Typography>
          )}
        </Box>
      )}

      {products.length === 0 && !loading && !error && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            {searchQuery ? 'No products found for your search.' : 'No products available.'}
          </Typography>
        </Box>
      )}

      {/* Products Grid with Loading Overlay */}
      <Box sx={{ position: 'relative' }}>
        {pageLoading && (
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1,
              minHeight: '400px',
            }}
          >
            <CircularProgress size={40} />
          </Box>
        )}
        
        <Grid container spacing={3} sx={{ opacity: pageLoading ? 0.6 : 1 }}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Pagination */}
      {paginationInfo && paginationInfo.totalPages > 1 && !isSearchMode && !loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <Pagination
            count={paginationInfo.totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
            sx={{
              '& .MuiPaginationItem-root': {
                fontSize: '1rem',
              },
            }}
          />
        </Box>
      )}
    </Container>
  );
}
