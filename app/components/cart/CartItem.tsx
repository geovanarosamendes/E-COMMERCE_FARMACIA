'use client';
import Image from 'next/image';
import { useCart } from './context/CartContext';

interface Props {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function CartItem({ id, name, price, quantity, image }: Props) {
  const { increaseItem, decreaseItem, removeItem } = useCart();

  return (
    <div className="flex items-center gap-4 border-b pb-4">
      <Image
        src={image}
        alt={name}
        width={70}
        height={70}
        className="rounded-md object-cover"
      />

      <div className="flex-1">
        <p className="font-semibold">{name}</p>
        <p className="text-sm text-gray-600">
          R$ {(price * quantity).toFixed(2)}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <button
            onClick={() => decreaseItem(id)}
            className="px-2 py-1 border rounded"
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() => increaseItem(id)}
            className="px-2 py-1 border rounded"
          >
            +
          </button>

          <button
            onClick={() => removeItem(id)}
            className="ml-4 text-red-500 text-sm"
          >
            remover
          </button>
        </div>
      </div>
    </div>
  );
}
