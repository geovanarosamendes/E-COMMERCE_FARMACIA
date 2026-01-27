'use client';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import StorefrontIcon from '@mui/icons-material/Storefront';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import { Box, Typography } from "@mui/material";

const Carousel = () => {

  const settings = {
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    arrows: false,
    
  };

  const slides = [
    {
      icon: <LocalShippingIcon sx={{ fontSize: 20, color: 'rgb(0, 145, 113)' }} />,
      text: "Entrega grátis!",
    },
    {
      icon: <StorefrontIcon sx={{ fontSize: 20, color: 'rgb(0, 145, 113)' }} />,
      text: "Compre pelo site e retire na loja",
    },
    {
      icon: <LocalOfferIcon sx={{ fontSize: 20, color: 'rgb(0, 145, 113)' }} />,
      text: "Promoções semanais em medicamentos e beleza",
    },
  ];

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: 1 }}>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex !important',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
              textAlign: 'center',
              width: '100%',
            }}
          >
            {slide.icon}
            <Typography sx={{ fontWeight: 80, color: 'rgb(4, 133, 133)' }}>
              {slide.text}
            </Typography>
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default Carousel;
