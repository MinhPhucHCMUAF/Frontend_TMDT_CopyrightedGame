import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useCategoryAdmin() {
  const [categories, setCategories] = useState<any[]>([]);
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCategories = async () => {
    try {
      const resCategory = await fetch(`${API_URL}/category-game`);
      const resGames = await fetch(`${API_URL}/product-game`);
      const dataCategory = await resCategory.json();
      const dataGames = await resGames.json();
      setCategories(dataCategory);
      setGames(dataGames);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return { categories, games, loading, loadCategories };
}
