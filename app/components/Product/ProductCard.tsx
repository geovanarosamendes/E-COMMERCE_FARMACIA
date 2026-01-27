'use client';
import React from 'react';
import { Box, Typography, Chip, Rating, IconButton } from '@mui/material';
import AddToCartButton from '../cart/AddToCartButton';
import { Product } from '@/services/productService';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Box
      sx={{
        width: 200,
        backgroundColor: '#fff',
        borderRadius: 2,
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        p: 1,
      }}
    >
      <Box sx={{ width: '100%', height: 180, position: 'relative' }}>
        {product.promotion && (
          <Chip
            label="Promoção"
            color="secondary"
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              backgroundColor: '#FF9900',
              color: 'white',
              fontWeight: 'bold',
            }}
          />
        )}
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: 'contain' }}
        />
      </Box>

      <Typography
        variant="subtitle1"
        sx={{ fontWeight: 600, fontSize: '0.9rem', height: 40, overflow: 'hidden' }}
      >
        {product.name}
      </Typography>

      <Typography
        variant="body2"
        sx={{ fontSize: '0.7rem', maxHeight: 30,  }}
      >
        {product.description}
      </Typography>

        <Rating defaultValue={4} size="small" />

      <Typography variant="h6" sx={{ fontWeight: 700, color: '#23c4ad', fontSize: '1rem' }}>
        R$ {product.price.toFixed(2)}
      </Typography>

      <Box sx={{ height: '1px', backgroundColor: '#e4e4e4', my: 0.5 }} />
      <AddToCartButton product={product} />
  
    </Box>
  );
};

export default ProductCard;
