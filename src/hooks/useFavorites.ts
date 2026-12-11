import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks.ts";
import { toggleFavorite } from "../store/favoritesSlice.ts";

const EMPTY: string[] = [];

export function useFavorites() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAppSelector((s) => s.auth.user);
  const ids = useAppSelector((s) => (user ? s.favorites.byUser[user.id] : undefined)) ?? EMPTY;

  const toggle = (productId: string) => {
    if (!user) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }
    dispatch(toggleFavorite({ userId: user.id, productId }));
  };

  return { ids, isFavorite: (id: string) => ids.includes(id), toggle };
}
