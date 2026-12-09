import { useLocation } from "react-router-dom";
import { Sidebar, type SidebarSection } from "../../sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faComment,
  faGamepad,
  faHouse,
  faNewspaper,
  faTableCellsLarge,
  faTicket,
} from "@fortawesome/free-solid-svg-icons";
export function SidebarAdmin() {
  const location = useLocation();
  const sections: SidebarSection[] = [
    {
      id: "main",
      items: [
        {
          id: "home",
          label: "Thống kê",
          url: "/admin",
          icon: (
            <FontAwesomeIcon
              icon={faHouse}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "games",
          label: "Quản lý sản phẩm game",
          url: "/admin/games",
          icon: (
            <FontAwesomeIcon
              icon={faGamepad}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "categories",
          label: "Thể loại game",
          url: "/admin/categories",
          icon: (
            <FontAwesomeIcon
              icon={faTableCellsLarge}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "publishers",
          label: "Nhà phát hành game",
          url: "/admin/publishers",
          icon: (
            <FontAwesomeIcon
              icon={faBuilding}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "vouchers",
          label: "Quản lý Voucher",
          url: "/admin/vouchers",
          icon: (
            <FontAwesomeIcon
              icon={faTicket}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "news",
          label: "Quản lý tin tức",
          url: "/admin/qltintuc",
          icon: (
            <FontAwesomeIcon
              icon={faNewspaper}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "comments",
          label: "Bình luận",
          url: "/admin/comments",
          icon: (
            <FontAwesomeIcon
              icon={faComment}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
      ],
    },
  ];

  let activeId = "home";
  sections[0].items.forEach((item) => {
    if (item.url !== "/admin" && location.pathname.startsWith(item.url)) {
      activeId = item.id;
    }
  });

  return (
    <Sidebar
      header="Quản trị viên"
      sections={sections}
      activeId={activeId}
      user={{ name: "Admin", subtitle: "admin@gmail.com" }}
    />
  );
}
