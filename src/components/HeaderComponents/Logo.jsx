import React from "react";
import amazonLogo from "/src/assets/images/header-logo.png";
import styles from "./Logo.module.css";
import { Link } from "react-router-dom";
const logo = () => {
  return (
    <>
      <Link className={styles.logo_link} to="/">
        <img className={styles.logo_image} src={amazonLogo} alt="logo-image" />
      </Link>
    </>
  );
};

export default logo;
