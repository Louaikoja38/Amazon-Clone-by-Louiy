import "./App.css";
import { db, auth } from "./services/firebase"; // تأكد من المسار الصحيح للمجلد
function App() {
  return (
    <div className="container">
      <h1>مرحباً بك!</h1>
      <p>ابدأ ببناء مشروعك هنا...</p>
    </div>
  );
}

export default App;
