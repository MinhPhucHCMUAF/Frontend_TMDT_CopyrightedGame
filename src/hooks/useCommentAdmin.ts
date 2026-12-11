import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useCommentAdmin() {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadComments = async () => {
    try {
      const resComment = await fetch(`${API_URL}/comments`);
      const dataComment = await resComment.json();
      setComments(dataComment);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadComments();
  }, []);

  return { comments, loading, loadComments };
}
