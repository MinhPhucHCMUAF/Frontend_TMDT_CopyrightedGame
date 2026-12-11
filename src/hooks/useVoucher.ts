import { useEffect, useState } from "react";
import { API_URL } from "../api/api";

export function useVoucher() {
  const [voucher, setVoucher] = useState<any[]>([]);
  const [searchPro, setSearchPro] = useState("");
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
  const keywordVoucher = voucher.filter((val: any) => {
    return val.voucherName.toLowerCase().includes(searchPro.toLowerCase());
  });
  return { voucher, searchPro, setSearchPro, keywordVoucher };
}
