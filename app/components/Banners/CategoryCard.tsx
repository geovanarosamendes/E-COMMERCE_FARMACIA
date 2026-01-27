'use client';
import React from 'react';

interface CategoryCardProps {
  title: string;
  subtitle: string;
  image: string;
}

const CategoryCard = ({ title, subtitle, image }: CategoryCardProps) => {
  return (
    <div className="flex flex-col bg-gray-100 rounded-lg shadow  p-4 gap-4 items-center hover:shadow-lg transition-shadow duration-300">
      <img src={image} alt={title} className="flex border border-gray-300 rounded " />
      <div className="flex flex-col flex-1 text-center justify-center">
        <h5 className="text-lg font-bold">{title}</h5>
        <p className="text-sm text-gray-600">{subtitle}</p>
      </div>
      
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
          title={item.title}
          subtitle={item.subtitle}
          image={item.image}
        />
      ))}
    </div>
  );
};
