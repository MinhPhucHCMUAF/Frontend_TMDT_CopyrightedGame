import { createBrowserRouter, Navigate } from "react-router-dom";
import { Layout } from "./Layout.tsx";
import Home from "../components/pages/home/Home.tsx";
import News from "../components/pages/news/News.tsx";
import NewsDetail from "../components/pages/news/NewsDetail.tsx";
import GameProducts from "../components/pages/games/Games.tsx";
import Contact from "../components/pages/contact/Contact.tsx";
import Guide from "../components/pages/info/Guide.tsx";
import Faq from "../components/pages/info/Faq.tsx";
import PolicyPage from "../components/pages/info/PolicyPage.tsx";
import ErrorPage from "./Error.tsx";
import Promotion from "../components/pages/promotion/Promotion.tsx";
import SupportRequest from "../components/pages/support/SupportRequest.tsx";
import GameDetailed from "../components/pages/games/GamesDetailed.tsx";
import { AdminLayout } from "./AdminLayout.tsx";
import { Dashboard } from "../components/pages/admin/Dashboard.tsx";
import { NewsAdmin } from "../components/pages/admin/NewsAdmin.tsx";
import { CategoryAdmin } from "../components/pages/admin/CategoryAdmin.tsx";
import { PublisherAdmin } from "../components/pages/admin/PublisherAdmin.tsx";
import { GameAdmin } from "../components/pages/admin/GameAdmin.tsx";
import { VoucherAdmin } from "../components/pages/admin/VoucherAdmin.tsx";
import { CommentAdmin } from "../components/pages/admin/CommentAdmin.tsx";
import Login from "../components/auth/Login.tsx";
import Register from "../components/auth/Register.tsx";
import ForgotPassword from "../components/auth/FotgotPassword.tsx";
import Cart from "../components/cart/Cart.tsx";
import { ProtectedRoute } from "./ProtectedRoute.tsx";
import Checkout from "../components/checkout/checkout.tsx";
import AccountLayout from "../components/account/AccountLayout.tsx";
import Profile from "../components/account/Profile.tsx";
import OrderHistory from "../components/account/OrderHistory.tsx";
import OrderDetail from "../components/account/OrderDetail.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "cart", element: <Cart /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: "checkout", element: <Checkout /> },
          {
            path: "account",
            element: <AccountLayout />,
            children: [
              { index: true, element: <Navigate to="profile" replace /> },
              { path: "profile", element: <Profile /> },
              { path: "orders", element: <OrderHistory /> },
              { path: "orders/:id", element: <OrderDetail /> },
            ],
          },
        ],
      },
      {
        path: "tin-tuc",
        element: <News />,
      },
      {
        path: "tin-tuc/:id",
        element: <NewsDetail />,
      },
      {
        path: "game",
        element: <GameProducts />,
      },
      {
        path: "game/:id",
        element: <GameDetailed />,
      },
      {
        path: "lien-he",
        element: <Contact />,
      },
      {
        path: "huong-dan",
        element: <Guide />,
      },
      {
        path: "cau-hoi-thuong-gap",
        element: <Faq />,
      },
      {
        path: "chinh-sach-doi-tra",
        element: <PolicyPage key="doi-tra" policyId="doi-tra" />,
      },
      {
        path: "chinh-sach-bao-mat",
        element: <PolicyPage key="bao-mat" policyId="bao-mat" />,
      },
      {
        path: "khuyen-mai",
        element: <Promotion />,
      },
      {
        path: "yeu-cau-ho-tro",
        element: <SupportRequest />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "games",
        element: <GameAdmin />,
      },
      {
        path: "qltintuc",
        element: <NewsAdmin />,
      },
      {
        path: "categories",
        element: <CategoryAdmin />,
      },
      {
        path: "publishers",
        element: <PublisherAdmin />,
      },
      {
        path: "vouchers",
        element: <VoucherAdmin />,
      },
      {
        path: "comments",
        element: <CommentAdmin />,
      },
      {
        path: "*",
        element: <ErrorPage />,
      },
    ],
  },
]);
