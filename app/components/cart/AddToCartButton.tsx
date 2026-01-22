'use client';
import React from 'react';
import { useCart, CartItem } from './context/CartContext';
import { Button } from '@mui/material';

interface AddToCartButtonProps {
  product: Omit<CartItem, 'quantity'>; 
  quantity?: number; 
}

const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  product,
  quantity = 1,
}) => {
  const { dispatch } = useCart();

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { ...product, quantity },
    });
  };

  return (
    <Button
      variant="contained"
      color="primary"
      onClick={handleAddToCart}
      sx={{
        textTransform: 'none',
        fontWeight: 600,
        borderRadius: 2,
        padding: '6px 12px',
      }}
    >
      Adicionar ao carrinho
    </Button>
  );
};

export default AddToCartButton;
