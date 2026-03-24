import React, { useState } from "react";
import styles from "./LoginLayout.module.css";
import { registerUser } from "../../utils/RegisterFirebase";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../services/firebase";
const LoginLayout = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();

    try {
      // 1. محاولة تسجيل الدخول
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      // 2. إذا نجح، ننتقل للصفحة الرئيسية
      if (userCredential) {
        navigate("/");
      }
    } catch (error) {
      // 3. إظهار الخطأ للمستخدم (مثل: خطأ في الباسورد)
      alert(error.message);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const user = await registerUser(email, password);
      if (user) {
        navigate("/");
      }
      console.log("Registered:", user);
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className={styles.Login_Layout_div}>
      <h1>Sign in</h1>
      <form className={styles.login_form}>
        <h5>Email</h5>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <h5>Password</h5>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        <button
          className={styles.login_button}
          type="submit"
          onClick={handleSignIn}
        >
          Sign in
        </button>
        <p className={styles.login_p}>
          By continuing, you agree to Amazon's Fake Clone Conditions of Use and
          Privacy Notice.
        </p>
        <button type="button" onClick={handleRegister}>
          {" "}
          Create your Amazon Account
        </button>
      </form>
    </div>
  );
};

export default LoginLayout;
