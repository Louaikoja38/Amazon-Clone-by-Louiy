import React from "react";
import styles from "./Header.module.css";
import Logo from "../../components/HeaderComponents/Logo";
import SearchBar from "../../components/HeaderComponents/SearchBar";
import NavBar from "../../components/HeaderComponents/NavBar";

const Header = () => {
  return (
    <div className={styles.header}>
      <Logo />
      <SearchBar />
      <NavBar />
    </div>
  );
};

export default Header;
