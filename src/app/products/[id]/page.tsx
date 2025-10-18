'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Rating,
  Chip,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  IconButton,
  TextField,
  List,
  ListItem,
  ListItemText,
  Skeleton,
} from '@mui/material';
import {
  ArrowBack,
  Add,
  Remove,
  ShoppingCart,
  LocalShipping,
  Security,
} from '@mui/icons-material';
import { useProduct } from '@/hooks/useProducts';
import { useCart } from '@/context/CartContext';

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addingToCart, setAddingToCart] = useState(false);

  const productId = params?.id as string;
  const { data: product, isLoading, isError, error } = useProduct(productId);

  const handleAddToCart = async () => {
    if (!product) return;

    try {
      setAddingToCart(true);
      addToCart(product, quantity);
      // Show success feedback could be added here
    } catch (err) {
      console.error('Error adding to cart:', err);
    } finally {
      setAddingToCart(false);
    }
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 1)) {
      setQuantity(newQuantity);
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Skeleton variant="rectangular" width="100%" height={400} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="text" width="40%" />
            <Box sx={{ mt: 2 }}>
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="80%" />
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          Error loading product: {error?.message || 'Product not found'}
        </Alert>
        <Button startIcon={<ArrowBack />} onClick={() => router.back()}>
          Go Back
        </Button>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          Product not found
        </Alert>
        <Button startIcon={<ArrowBack />} onClick={() => router.back()}>
          Go Back
        </Button>
      </Container>
    );
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const savings = product.price - discountedPrice;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => router.back()}
        sx={{ mb: 3 }}
        variant="outlined"
      >
        Back to Products
      </Button>

      <Grid container spacing={4}>
        {/* Product Images */}
        <Grid item xs={12} md={6}>
          <Box>
            <Card sx={{ mb: 2 }}>
              <Box sx={{ position: 'relative', paddingTop: '100%' }}>
                <Image
                  src={product.images[selectedImage] || product.thumbnail}
                  alt={product.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </Box>
            </Card>
            
            {product.images.length > 1 && (
              <Grid container spacing={1}>
                {product.images.map((image, index) => (
                  <Grid item xs={3} key={index}>
                    <Card
                      sx={{
                        cursor: 'pointer',
                        border: selectedImage === index ? 2 : 0,
                        borderColor: 'primary.main',
                      }}
                      onClick={() => setSelectedImage(index)}
                    >
                      <Box sx={{ position: 'relative', paddingTop: '100%' }}>
                        <Image
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          fill
                          style={{ objectFit: 'cover' }}
                          sizes="25vw"
                        />
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Box>
        </Grid>

        {/* Product Information */}
        <Grid item xs={12} md={6}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
              {product.title}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Rating value={product.rating} readOnly precision={0.1} />
              <Typography variant="body2" color="text.secondary">
                ({product.rating}) • {product.reviews.length} reviews
              </Typography>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
                  ${discountedPrice.toFixed(2)}
                </Typography>
                {product.discountPercentage > 0 && (
                  <>
                    <Typography
                      variant="h6"
                      color="text.secondary"
                      sx={{ textDecoration: 'line-through' }}
                    >
                      ${product.price.toFixed(2)}
                    </Typography>
                    <Chip
                      label={`${Math.round(product.discountPercentage)}% OFF`}
                      color="error"
                      size="small"
                    />
                  </>
                )}
              </Box>
              {savings > 0 && (
                <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
                  You save ${savings.toFixed(2)}
                </Typography>
              )}
            </Box>

            <Typography variant="body1" paragraph sx={{ mb: 3 }}>
              {product.description}
            </Typography>

            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Stock: {product.stock} available
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Category: {product.category}
              </Typography>
              {product.brand && (
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Brand: {product.brand}
                </Typography>
              )}
            </Box>

            {/* Quantity Selector */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Typography variant="body1">Quantity:</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 1 }}>
                <IconButton
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  size="small"
                >
                  <Remove />
                </IconButton>
                <TextField
                  value={quantity}
                  size="small"
                  sx={{
                    width: 60,
                    '& .MuiOutlinedInput-root': {
                      border: 'none',
                      '& fieldset': { border: 'none' },
                    },
                    '& input': { textAlign: 'center' },
                  }}
                  inputProps={{ min: 1, max: product.stock }}
                  type="number"
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val >= 1 && val <= product.stock) {
                      setQuantity(val);
                    }
                  }}
                />
                <IconButton
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  size="small"
                >
                  <Add />
                </IconButton>
              </Box>
            </Box>

            {/* Add to Cart Button */}
            <Button
              variant="contained"
              size="large"
              startIcon={<ShoppingCart />}
              onClick={handleAddToCart}
              disabled={addingToCart || product.stock === 0}
              sx={{ mb: 3, py: 1.5, px: 4 }}
              fullWidth
            >
              {addingToCart ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </Button>

            {/* Product Features */}
            <Box sx={{ mb: 3 }}>
              <List dense>
                <ListItem>
                  <LocalShipping sx={{ mr: 2, color: 'primary.main' }} />
                  <ListItemText
                    primary="Free Shipping"
                    secondary={product.shippingInformation}
                  />
                </ListItem>
                <ListItem>
                  <Security sx={{ mr: 2, color: 'primary.main' }} />
                  <ListItemText
                    primary="Warranty"
                    secondary={product.warrantyInformation}
                  />
                </ListItem>
              </List>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Product Reviews */}
      {product.reviews.length > 0 && (
        <Box sx={{ mt: 6 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
            Customer Reviews
          </Typography>
          <Grid container spacing={3}>
            {product.reviews.slice(0, 6).map((review, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        {review.rating}/5
                      </Typography>
                    </Box>
                    <Typography variant="body2" paragraph>
                      &quot;{review.comment}&quot;
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      - {review.reviewerName}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
}
