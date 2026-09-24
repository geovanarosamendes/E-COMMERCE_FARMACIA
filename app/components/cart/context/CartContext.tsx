'use client';
import { createContext, useContext, useReducer, useEffect, useRef } from "react";

export interface CartItem {
  id: number;
  image?: string;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

type CartAction =
  | { type: "ADD_ITEM"; payload: CartItem }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOAD_CART"; payload: CartItem[] };

const initialState: CartState = {
  items: [],
};

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM":
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.payload.id
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, action.payload],
      };

    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.id !== action.payload),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      };

    case "CLEAR_CART":
      return { ...state, items: [] };

    case "LOAD_CART":
      return { ...state, items: action.payload };

    default:
      return state;
  }
};

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  itemExists: (id: number) => boolean;
  getItemTotal: (id: number) => number;
  getSubtotal: () => number;
  increaseItem: (id: number) => void;
  decreaseItem: (id: number) => void;
  removeItem: (id: number) => void;
}>({
  state: initialState,
  dispatch: () => null,
  itemExists: () => false,
  getItemTotal: () => 0,
  getSubtotal: () => 0,
  increaseItem: () => {},
  decreaseItem: () => {},
  removeItem: () => {},
});

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const canPersist = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      dispatch({ type: "LOAD_CART", payload: JSON.parse(stored) });
    }
  }, []);

  useEffect(() => {
    if (!canPersist.current) {
      canPersist.current = true;
      return;
    }
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  const itemExists = (id: number) => {
    return state.items.some((item) => item.id === id);
  };

  const getItemTotal = (id: number) => {
    const item = state.items.find((i) => i.id === id);
    return item ? item.price * item.quantity : 0;
  };

  const getSubtotal = () => {
    return state.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const increaseItem = (id: number) => {
    const item = state.items.find((i) => i.id === id);
    if (!item) return;

    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id, quantity: item.quantity + 1 },
    });
  };

  const decreaseItem = (id: number) => {
    const item = state.items.find((i) => i.id === id);
    if (!item) return;

    if (item.quantity === 1) {
      dispatch({ type: "REMOVE_ITEM", payload: id });
      return;
    }

    dispatch({
      type: "UPDATE_QUANTITY",
      payload: { id, quantity: item.quantity - 1 },
    });
  };

  const removeItem = (id: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  return (
    <CartContext.Provider
      value={{
        state,
        dispatch,
        itemExists,
        getItemTotal,
        getSubtotal,
        increaseItem,
        decreaseItem,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
