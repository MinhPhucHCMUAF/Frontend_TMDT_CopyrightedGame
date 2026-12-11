import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addToCart } from "../store/cartSlice";
import type { Product } from "../types";
export function gameToProduct(game: any, genre = ""): Product {
  return {
    id: `game-${game.id}`,
    name: game.title,
    platform: "PC",
    genre,
    description: game.summary ?? "",
    price: Number(game.price),
    gradient: "linear-gradient(135deg,#0d3b66,#8d99ae)",
  };
}

export function useAddGameToCart() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((s) => s.cart.items);
  const isInCart = (game: any) =>
    !!game && cartItems.some((i) => i.product.id === `game-${game.id}`);
  const addGame = (game: any, genre = "") => {
    if (!game) return;
    dispatch(addToCart({ product: gameToProduct(game, genre) }));
  };
  return { addGame, isInCart };
}
