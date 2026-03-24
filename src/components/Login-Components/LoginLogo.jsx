import React from "react";
import styles from "./LoginLogo.module.css";
import loginImg from "../../assets/images/Amazon_2024_logo.svg";
import { Link } from "react-router-dom";
const LoginLogo = () => {
  return (
    <Link to="/">
      <img className={styles.logo_img} src={loginImg} alt="" />
    </Link>
  );
};

export default LoginLogo;
