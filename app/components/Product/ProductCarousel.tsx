'use client';
import React from 'react';
import Slider, { Settings } from 'react-slick';
import ProductCard from './ProductCard';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Box, IconButton } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Product } from '@/services/productService';

interface ProductCarouselProps {
  products: Product[];
}

const NextArrow = (props: any) => {
  const { onClick } = props;
  return (
    <IconButton
      onClick={onClick}
      sx={{
        position: 'absolute',
        top: '50%',
        right: -20,
        transform: 'translateY(-50%)',
        zIndex: 10,
        backgroundColor: 'white',
        '&:hover': { backgroundColor: '#f0f0f0' }
      }}
    >
      <ArrowForwardIosIcon />
    </IconButton>
  );
};

const PrevArrow = (props: any) => {
  const { onClick } = props;
  return (
    <IconButton
      onClick={onClick}
      sx={{
        position: 'absolute',
        top: '50%',
        left: -20,
        transform: 'translateY(-50%)',
        zIndex: 10,
        backgroundColor: 'white',
        '&:hover': { backgroundColor: '#f0f0f0' }
      }}
    >
      <ArrowBackIosIcon />
    </IconButton>
  );
};

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products }) => {
  const settings: Settings = {
    infinite: true,
    speed: 600,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } }
    ]
  };

  return (
    <Box sx={{ maxWidth: 1400, mx: 'auto', py: 4, px: 2, position: 'relative' }}>
      <Slider {...settings}>
        {products.slice(0, 12).map(product => (
          <Box key={product.id} sx={{ px: 1 }}>
            <ProductCard product={product} />
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default ProductCarousel;
