import React from "react";
import homeImage from "../../assets/images/home.jpg";
import styles from "./HomeBackgroundImg.module.css";
const HomeBackgroundImg = () => {
  return <img className={styles.home_Img} src={homeImage} alt="" />;
};

export default HomeBackgroundImg;
