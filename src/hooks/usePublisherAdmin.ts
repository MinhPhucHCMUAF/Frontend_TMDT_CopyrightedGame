import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function usePublisherAdmin() {
  const [publishers, setPublishers] = useState<any[]>([]);
  const [games, setGames] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPublishers = async () => {
    try {
      const resPublisher = await fetch(`${API_URL}/publisher-game`);
      const resGames = await fetch(`${API_URL}/product-game`);
      const dataPublisher = await resPublisher.json();
      const dataGames = await resGames.json();
      setPublishers(dataPublisher);
      setGames(dataGames);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadPublishers();
  }, []);

  return { publishers, games, loading, loadPublishers };
}
