import React from "react";
import styles from "./SearchBar.module.css";
import seacrhIcon from "../../assets/icons/searchIcon.png";
const SearchBar = () => {
  return (
    <div className={styles.searchBarDiv}>
      <input className={styles.searchInput} type="text" />
      <img className={styles.seacrhIcon} src={seacrhIcon} alt="seacrh-Icon" />
    </div>
  );
};

export default SearchBar;
