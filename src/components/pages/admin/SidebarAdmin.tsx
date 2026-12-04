import { Sidebar, type SidebarSection } from "../../sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuilding,
  faCog,
  faComment,
  faGamepad,
  faHouse,
  faNewspaper,
  faTableCellsLarge,
  faTicket,
} from "@fortawesome/free-solid-svg-icons";
export function SidebarAdmin() {
  const sections: SidebarSection[] = [
    {
      id: "main",
      items: [
        {
          id: "home",
          label: "Thống kê",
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
          icon: (
            <FontAwesomeIcon
              icon={faBuilding}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "vouchers",
          label: "Voucher",
          icon: (
            <FontAwesomeIcon
              icon={faTicket}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "news",
          label: "Tin tức",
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
          icon: (
            <FontAwesomeIcon
              icon={faComment}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
        {
          id: "settings",
          label: "Cài đặt",
          icon: (
            <FontAwesomeIcon
              icon={faCog}
              style={{ color: "rgb(130, 132, 140)" }}
            />
          ),
        },
      ],
    },
  ];
  return (
    <Sidebar
      header="Quản trị viên"
      sections={sections}
      defaultActiveId="home"
      user={{ name: "Admin", subtitle: "admin@gmail.com" }}
    />
  );
}
