import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useVoucherAdmin() {
  const [vouchers, setVouchers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadVouchers = async () => {
    try {
      const resVoucher = await fetch(`${API_URL}/vouchers`);
      const dataVoucher = await resVoucher.json();
      setVouchers(dataVoucher);
    } catch (err) {
      console.log(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadVouchers();
  }, []);

  return { vouchers, loading, loadVouchers };
}
