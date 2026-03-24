import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./layouts/HeaderLayout/Header";
import { db, auth } from "./services/firebase"; 
import Login_page from "./pages/Login/Login_page";
import { useEffect } from "react";
import { useAuth } from "./store/GlobalState";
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
        <Route path="*" element={<h1>Page not found</h1>} />
        <Route path="/" element={<Header />} />
        <Route path="/login" element={<Login_page />} />
      </Routes>
    </div>
  );
}

export default App;
