'use client';

import React, { useState, useEffect } from 'react';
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
  Backdrop,
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { PaginationInfo } from '@/types';
import { useProductsByPage, useSearchProducts } from '@/hooks/useProducts';
import { getPaginationInfo } from '@/utils/api';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageLoading, setPageLoading] = useState(false);
  
  const itemsPerPage = 20;



  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Determine if we're in search mode
  const isSearchMode = debouncedSearch.trim().length > 0;

  // Use appropriate query based on search mode
  const productsQuery = useProductsByPage(currentPage, itemsPerPage);
  const searchQueryResults = useSearchProducts(debouncedSearch);

  // Select the appropriate query result
  const activeQuery = isSearchMode ? searchQueryResults : productsQuery;

  const handlePageChange = async (event: React.ChangeEvent<unknown>, page: number) => {
    if (pageLoading || isSearchMode) return;
    
    setPageLoading(true);
    setCurrentPage(page);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Add a small delay to show loading state
    setTimeout(() => {
      setPageLoading(false);
    }, 300);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setDebouncedSearch('');
    setCurrentPage(1);
  };

  // Calculate pagination info
  const paginationInfo = activeQuery.data ? getPaginationInfo(activeQuery.data, currentPage) : null;

  if (activeQuery.isLoading && !pageLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  if (activeQuery.isError) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          Error loading products: {activeQuery.error?.message || 'Something went wrong'}
        </Alert>
      </Container>
    );
  }

  const products = activeQuery.data?.products || [];

  return (
    <>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', textAlign: 'center' }}>
            Welcome to Our Store
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', mb: 3 }}>
            Discover amazing products at great prices
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {searchQueryResults.isLoading ? <CircularProgress size={20} /> : <Search />}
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

        {/* Results Info */}
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
          {isSearchMode ? (
            <Stack direction="row" spacing={2} alignItems="center">
              <Chip
                icon={<FilterList />}
                label={`Search: "${debouncedSearch}"`}
                onDelete={handleClearSearch}
                color="primary"
                variant="outlined"
              />
              <Typography variant="body2" color="text.secondary">
                {products.length} results found
              </Typography>
            </Stack>
          ) : (
            <>
              <Typography variant="body1" color="text.secondary">
                Showing {products.length} of {paginationInfo?.totalItems || 0} products
              </Typography>
              {paginationInfo && (
                <Typography variant="body2" color="text.secondary">
                  Page {paginationInfo.currentPage} of {paginationInfo.totalPages}
                </Typography>
              )}
            </>
          )}
        </Box>

        {/* Products Grid */}
        {products.length > 0 ? (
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
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              {isSearchMode ? 'No products found for your search.' : 'No products available.'}
            </Typography>
          </Box>
        )}

        {/* Pagination */}
        {!isSearchMode && paginationInfo && paginationInfo.totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <Pagination
              count={paginationInfo.totalPages}
              page={currentPage}
              onChange={handlePageChange}
              color="primary"
              size="large"
              showFirstButton
              showLastButton
              disabled={pageLoading}
              sx={{
                '& .MuiPaginationItem-root': {
                  fontSize: '1rem',
                },
              }}
            />
          </Box>
        )}
      </Container>

      {/* Page Loading Backdrop */}
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={pageLoading}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <CircularProgress color="inherit" />
          <Typography sx={{ mt: 2 }}>Loading page...</Typography>
        </Box>
      </Backdrop>
    </>
  );
}
