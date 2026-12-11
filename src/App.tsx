import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { router } from "./route/Router.tsx";
import { useAppDispatch } from "./store/hooks.ts";
import { fetchVouchers } from "./store/voucherSlice.ts";

function App() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchVouchers());
  }, [dispatch]);
  return <RouterProvider router={router} />;
}
export default App;
