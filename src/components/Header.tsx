'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Button,
} from '@mui/material';
import { ShoppingCart, Store } from '@mui/icons-material';

export default function Header() {
  const { getTotalItems } = useCart();

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#1976d2' }}>
      <Toolbar>
        <Store sx={{ mr: 2 }} />
        <Typography
          variant="h6"
          component={Link}
          href="/"
          sx={{
            flexGrow: 1,
            textDecoration: 'none',
            color: 'inherit',
            fontWeight: 'bold',
          }}
        >
          E-Commerce Store
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            component={Link}
            href="/"
            color="inherit"
            sx={{ textTransform: 'none' }}
          >
            Home
          </Button>

          <IconButton
            component={Link}
            href="/cart"
            color="inherit"
            size="large"
            aria-label="shopping cart"
          >
            <Badge badgeContent={getTotalItems()} color="error">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
