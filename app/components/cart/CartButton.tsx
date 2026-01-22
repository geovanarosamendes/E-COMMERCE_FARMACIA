"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "./context/CartContext";

export default function CartButton() {
  const { state } = useCart();

  const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Link href="/cart" className="relative inline-block">
      <ShoppingCart size={28} />

      {totalItems > 0 && (
        <span
          className="
            absolute -top-1 -right-1 
            bg-red-600 text-white 
            text-xs font-bold 
            rounded-full 
            w-5 h-5 
            flex items-center justify-center
          "
        >
          {totalItems}
        </span>
      )}
    </Link>
  );
}
