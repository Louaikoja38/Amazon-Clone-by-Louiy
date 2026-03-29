import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./layouts/HeaderLayout/Header";
import { db, auth } from "./services/firebase";
import Login_page from "./pages/Login/Login_page";
import { useEffect } from "react";
import { useAuth } from "./store/GlobalState";
import HomeLayout from "./layouts/Home-layout/HomeLayout";
import CheckOutLayout from "./layouts/CheckOut-Layout/CheckOutLayout";
import PaymentPageLayout from "./layouts/PaymentPage-layout/PaymentPageLayout";
import "./styles/ButtonStyle.css";
import OrdersLayout from "./layouts/Orders-Layout/OrdersLayout";
function App() {
  const { dispatch, user } = useAuth();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      if (authUser) {
        dispatch({
          type: "SET_USER",
          user: authUser,
        });
      } else {
        dispatch({
          type: "SET_USER",
          user: null,
        });
      }
    });

    return () => unsubscribe(); // تنظيف الـ Listener عند إغلاق المكون
  }, [dispatch]);

  return (
    <div className="home">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />
              <HomeLayout />
            </>
          }
        />
        <Route path="/login" element={<Login_page />} />
        <Route
          path="/checkout"
          element={
            <>
              {" "}
              <Header />
              <CheckOutLayout />
            </>
          }
        />
        <Route path="*" element={<h1>Page not found</h1>} />
        <Route
          path="/payment"
          element={
            <>
              {" "}
              <Header />
              <PaymentPageLayout />
            </>
          }
        />
        <Route
          path="/orders"
          element={
            <>
              <Header />
              <OrdersLayout />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
