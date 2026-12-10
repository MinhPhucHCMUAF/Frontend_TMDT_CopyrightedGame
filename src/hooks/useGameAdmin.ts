import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useGameAdmin() {
  const [games, setGames] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [publishers, setPublishers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadGames = async () => {
    try {
      const resGames = await fetch(`${API_URL}/product-game`);
      const resCategory = await fetch(`${API_URL}/category-game`);
      const resPublisher = await fetch(`${API_URL}/publisher-game`);
      const dataGames = await resGames.json();
      const dataCategory = await resCategory.json();
      const dataPublisher = await resPublisher.json();
      setGames(dataGames);
      setCategories(dataCategory);
      setPublishers(dataPublisher);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadGames();
  }, []);

  return { games, categories, publishers, loading, loadGames };
}
