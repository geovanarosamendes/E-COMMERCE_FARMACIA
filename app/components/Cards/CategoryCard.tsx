'use client';
import React from 'react';

interface CategoryCardProps {
  image: string;
}

const CategoryCard = ({image }: CategoryCardProps) => {
  return (
    <div className=' sm:w-48 flex justify-center items-center px-2 gap-4'>
      <img src={image}alt= 'card-info' className='card-image' />
    </div>
    
    
  );
};

interface CategoryListProps {
  items: CategoryCardProps[];
}

export const CategoryList = ({ items }: CategoryListProps) => {
  return (
    <div className="flex gap-4">
      {items.map((item, index) => (
        <CategoryCard
          key={index}
          image={item.image}
        />
      ))}
    </div>
  );
};
