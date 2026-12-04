import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useRating() {
  const [rating, setRating] = useState([]);
  const [ratingOptions, setRatingOptions] = useState([]);
  useEffect(() => {
    const loadRating = async () => {
      const resRating = await fetch(`${API_URL}/comments`);
      const resRatingOptions = await fetch(`${API_URL}/ratingOptions`);
      const dataRating = await resRating.json();
      const dataRatingOptions = await resRatingOptions.json();
      setRating(dataRating);
      setRatingOptions(dataRatingOptions);
      try {
      } catch (err) {
        console.log(err);
      }
    };
    loadRating();
  }, []);
  return { rating, ratingOptions };
}
