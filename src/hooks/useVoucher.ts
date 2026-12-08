import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useVoucher() {
  const [voucher, setVoucher] = useState<any[]>([]);
  useEffect(() => {
    const loadVouchers = async () => {
      try {
        const resVoucher = await fetch(`${API_URL}/vouchers`);
        const dataVoucher = await resVoucher.json();
        setVoucher(dataVoucher);
      } catch (err) {
        console.log(err);
      }
    };
    loadVouchers();
  }, []);
  return voucher;
}
