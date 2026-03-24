import React from "react";
import styles from "./Login_page.module.css";
import LoginLogo from "../../components/Login-Components/LoginLogo";
import LoginLayout from "../../layouts/Login-Layout/LoginLayout";
const Login_page = () => {
  return (
    <div className={styles.Login_page_div}>
      <LoginLogo />
      <LoginLayout />
    </div>
  );
};

export default Login_page;
