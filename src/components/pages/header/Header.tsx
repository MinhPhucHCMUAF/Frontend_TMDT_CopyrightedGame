import { Link, NavLink, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { logout } from "../../../services/authService.ts";
import { selectCartCount } from "../../../store/cartSlice.ts";
import { useAppDispatch, useAppSelector } from "../../../store/hooks.ts";
import { setUser } from "../../../store/authSlice.ts";
import "./headerstyle.css";
import {
  faMagnifyingGlass,
  faBars,
  faCartShopping,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
export function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((s: any) => s.auth.user);
  const cartCount = useAppSelector(selectCartCount);
  const handleLogout = () => {
    logout();
    dispatch(setUser(null));
    navigate("/");
  };

  return (
    <header className="text-white" id="header-top">
      <nav className="navbar navbar-dark ">
        <div className="container">
          <div className="d-flex align-items-center justify-content-center flex-wrap w-100 gap-2">
            <Link to={"/"} className="navbar-brand fw-bold text-danger me-3">
              KHO GAME
            </Link>
            <div className="flex-grow-1 me-2">
              <form className="d-flex gap-2" role="search">
                <input
                  className="form-control"
                  type="search"
                  placeholder="Bạn muốn tìm kiếm gì...."
                />
                <button className=" btn btn-danger text-nowrap" type="submit">
                  <FontAwesomeIcon icon={faMagnifyingGlass} /> Tìm kiếm
                </button>
              </form>
            </div>
            <ul className="navbar-nav flex-row align-items-center flex-shrink-0 gap-4 m-2">
              {user ? (
                <li className="nav-item dropdown position-relative">
                  <button
                    type="button"
                    className="btn-profile bg-transparent text-white fw-semibold d-flex gap-2 align-items-center dropdown-toggle"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <FontAwesomeIcon icon={faUser} />
                    <strong>{user.fullName.split(" ").slice(-1)[0]}</strong>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end position-absolute">
                    <li>
                      <Link className="dropdown-item" to="/account/profile">
                        Hồ sơ cá nhân
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/account/orders">
                        Lịch sử đơn hàng
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/account/library">
                        Thư viện game
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/account/favorites">
                        Game yêu thích
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/account/vouchers">
                        Mã giảm giá của tôi
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button className="dropdown-item" onClick={handleLogout}>
                        Đăng xuất
                      </button>
                    </li>
                  </ul>
                </li>
              ) : (
                <li className="nav-item ">
                  <Link
                    to="/login"
                    className="nav-link fw-semibold btn-profile d-flex gap-2 align-items-center"
                  >
                    <FontAwesomeIcon
                      icon={faUser}
                      style={{ color: "rgb(242, 243, 246)" }}
                    />
                    <strong>Đăng nhập</strong>
                  </Link>
                </li>
              )}
              <li className="nav-item ">
                <Link
                  to="/cart"
                  className="nav-link fw-semibold btn-cart position-relative"
                  aria-label="Giỏ hàng"
                >
                  <strong>
                    <FontAwesomeIcon
                      icon={faCartShopping}
                      style={{ color: "black" }}
                    />
                  </strong>
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <nav className="mt-2 p-1" id="navbar-2">
        <div className="container d-flex align-items-center justify-content-center flex-wrap gap-2">
          <ul className="nav nav-menu d-flex flex-wrap align-items-center justify-content-center">
            <li className="nav-item col text-center">
              <NavLink
                className="nav-link active text-white fw-semibold text-nowrap"
                to={"/game"}
              >
                <FontAwesomeIcon icon={faBars} />
                <span className="ms-2">Danh sách Game</span>
              </NavLink>
            </li>
            <li className="nav-item col text-center">
              <NavLink
                className="nav-link active text-white fw-semibold text-nowrap"
                to={"/"}
              >
                Trang chủ
              </NavLink>
            </li>
            <li className="nav-item col text-center">
              <NavLink
                className="nav-link text-white fw-semibold text-nowrap"
                to={"/tin-tuc"}
              >
                Tin tức
              </NavLink>
            </li>
            <li className="nav-item col text-center">
              <NavLink
                className="nav-link text-white fw-semibold text-nowrap"
                to={"/khuyen-mai"}
              >
                Khuyến mãi
              </NavLink>
            </li>
            <li className="nav-item col text-center">
              <NavLink
                className="nav-link text-white fw-semibold text-nowrap"
                to={"/lien-he"}
              >
                Liên hệ
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
