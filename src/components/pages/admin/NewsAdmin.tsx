import { useEffect } from "react";
import { useNewsData } from "../../../hooks/useNewsData";
import { PageHeading } from "./Header";
import { DataTable } from "datatables.net-dt";
import "datatables.net-dt/css";
export function NewsAdmin() {
  const { news } = useNewsData();
  useEffect(() => {
    const dt = new DataTable("#newsSystem", {
      data: news,
      columns: [
        { data: "title", title: "Tên tin tức" },
        { data: "category", title: "Chuyên mục" },
        { data: "summary", title: "Tóm tắt" },
        { data: "content", title: "Nội dung" },
        { data: "date", title: "Ngày tạo" },
        { data: "views", title: "Lượt xem" },
      ],
    });
    return () => {
      dt.destroy();
    };
  }, [news]);
  return (
    <div className="d-flex flex-column text-white">
      <PageHeading page="Quản lý tin tức" />
      <div className="container p-2 text-white">
        <div className="text-info">
          <h5>QUẢN LÝ TIN TỨC</h5>
        </div>
        <div className="table-news">
          <table id="newsSystem" className="display"></table>
        </div>
      </div>
    </div>
  );
}
