import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./layouts/HeaderLayout/Header";
import { db, auth } from "./services/firebase"; // تأكد من المسار الصحيح للمجلد
import Login_page from "./pages/Login/Login_page";
function App() {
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
