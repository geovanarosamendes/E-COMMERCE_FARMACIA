'use client';
import React, { ReactNode } from 'react';
import { useCart, CartItem } from './context/CartContext';
import { GrCart } from 'react-icons/gr';

interface AddToCartButtonProps {
  product: Omit<CartItem, 'quantity'>; 
  quantity?: number; 
  icon?:ReactNode;
  text?: string;
}

const AddToCartButton = ({
  product,
  quantity = 1,
  icon = <GrCart size={30} aria-hidden="true" />,
  text = 'Adicionar item',
}: AddToCartButtonProps) => {
  const { dispatch } = useCart();

  const safeQuantity = Math.max(1, quantity);

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { ...product, quantity: safeQuantity },
    });
  };

  return (
    <div className="flex gap-3 items-center">
      <span className="font-bold">{text}</span>
    <button
        type="button"
        className="btn btn-orange"
        onClick={handleAddToCart}
        aria-label="Adicionar item ao carrinho"
    >
        {icon}
    </button>
      
   </div>
   
  );
};

export default AddToCartButton;
