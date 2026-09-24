'use client'

import AddToCartButton from "../cart/AddToCartButton";

interface ProductModalProps { 
  product: {
    id: number;
    title: string;
    description: string;
    price: number;
    imageUrl: string;
  }  
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal = ({ product, isOpen, onClose }: ProductModalProps) => {
  if (!isOpen) return null;

  return (
    <main className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg w-full max-w-md relative flex flex-col gap-4">
        
        <button 
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          Fechar
        </button>

   
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-48 object-contain rounded"
        />

     
        <h2 className="text-xl font-bold">{product.title}</h2>

       
        <p className="text-gray-600 text-sm">{product.description}</p>

 
        <span className="text-green-500 font-bold text-lg">
          R$ {product.price.toFixed(2)}
        </span>

      
        <AddToCartButton 
          product={{
            id: product.id,
            name: product.title,
            price: product.price,
            image: product.imageUrl
          }}
          text="Adicionar ao carrinho"
        />
      </div>
    </main>
  );
}

export default ProductModal;
