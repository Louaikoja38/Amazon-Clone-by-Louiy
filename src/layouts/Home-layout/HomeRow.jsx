import React from "react";
import styles from "./HomeRow.module.css";
const HomeRow = ({ children }) => {
  return <div className={styles.home_row}>HomeRow{children}</div>;
};

export default HomeRow;
