"use client";
import Link from "next/link";
import { useCart } from "../components/cart/context/CartContext";
import CartItem from "../components/cart/CartItem";

export default function CartPage() {
  const { state, getSubtotal, dispatch } = useCart();
  const isEmpty = state.items.length === 0;

  return (
    <div className="min-h-screen max-w-3xl mx-auto items-center justify-center px-5 py-10 flex flex-col">
      <h1 className="text-2xl font-semibold mb-6">Seu Carrinho</h1>

      {isEmpty ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <p className="text-orange-500 font-bold text-lg mb-4">
            Seu carrinho está vazio
          </p>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-16 h-16 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25h10.036c.966 0 
              1.813-.621 2.1-1.542l2.053-6.553A1.125 1.125 0 0 0 
              20.625 4.5H5.106M7.5 14.25L5.106 4.5M7.5 14.25l-1.19 
              4.162A1.125 1.125 0 0 0 7.387 19.5h9.886M16.5 
              19.5a1.125 1.125 0 1 1-2.25 0m4.5 0a1.125 1.125 
              0 1 1-2.25 0"
            />
          </svg>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-6">
          {state.items.map((item) => (
            <CartItem
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              quantity={item.quantity}
              image={item.image || "/placeholder.png"}
            />
          ))}

          <div className="mt-8 border-t pt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-medium">Subtotal:</span>
              <span className="text-lg font-semibold">
                R$ {getSubtotal().toFixed(2)}
              </span>
            </div>

            <div className="flex flex-col gap-3 mt-6">
              <Link href="/" className="text-center py-2 border rounded-md">
                Continuar comprando
              </Link>

              <Link
                href="/checkout"
                className="text-center py-2 bg-blue-600 text-white rounded-md"
              >
                Finalizar compra
              </Link>

              <button
                className="text-sm text-red-500"
                onClick={() => dispatch({ type: "CLEAR_CART" })}
              >
                limpar carrinho
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
