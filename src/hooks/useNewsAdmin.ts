import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useNewsAdmin() {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNews = async () => {
    try {
      const resNews = await fetch(`${API_URL}/news`);
      const dataNews = await resNews.json();
      setNews(dataNews);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadNews();
  }, []);

  return { news, loading, loadNews };
}
