'use client';

import React from 'react';
import { Box, Typography, Button, Alert } from '@mui/material';
import { Refresh } from '@mui/icons-material';

interface ErrorDisplayProps {
  error?: string;
  onRetry?: () => void;
  title?: string;
}

export default function ErrorDisplay({ 
  error = 'Something went wrong', 
  onRetry,
  title = 'Error'
}: ErrorDisplayProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="50vh"
      gap={3}
      px={2}
    >
      <Alert severity="error" sx={{ maxWidth: 600, width: '100%' }}>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1">
          {error}
        </Typography>
      </Alert>
      
      {onRetry && (
        <Button
          variant="contained"
          startIcon={<Refresh />}
          onClick={onRetry}
          size="large"
        >
          Try Again
        </Button>
      )}
    </Box>
  );
}
