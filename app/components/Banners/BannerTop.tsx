"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Banner {
  id: number;
  src: string;
  alt: string;
}

const banners: Banner[] = [
  { id: 1, src: "/banners/banner1.jpg", alt: "Promoção 1" },
  { id: 2, src: "/banners/banner2.jpg", alt: "Promoção 2" },
  { id: 3, src: "/banners/banner3.jpg", alt: "Promoção 3" },
  { id: 4, src: "/banners/banner4.jpg", alt: "Promoção 4" },
];

const BannersTop = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
    centerMode: true,
    centerPadding: "0px", 
  };

  return (
    <div className="w-full flex justify-center ">
      <div className="max-w-[1200px] w-full py-2">
        <Slider {...settings}>
          {banners.map((banner) => (
            <div key={banner.id} className="flex justify-center px-2">
              <img
                src={banner.src}
                alt={banner.alt}
                className="w-full h-auto object-cover rounded-lg"
                style={{ 
                  width: "100%",
                  maxWidth: "1200px",
                  height: "auto",
                  aspectRatio: "16/4",
                  objectFit: "cover",
                  
                }}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default BannersTop;
