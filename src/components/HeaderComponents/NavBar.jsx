import React from "react";
import styles from "./NavBar.module.css";
import { Link } from "react-router-dom";
import cartIcon from "../../assets/icons/shopping-cart.png";
const NavBar = () => {
  return (
    <div className={styles.navDiv}>
      <Link to="/login" className={styles.nav_links}>
        <div className={styles.HeaderOption}>
          <div className={styles.HeaderOptionLineOne}>Hello Guest</div>
          <div className={styles.HeaderOptionLineTwo}>Sign In</div>
        </div>
      </Link>
      <Link to="/orders" className={styles.nav_links}>
        <div className={styles.HeaderOption}>
          <div className={styles.HeaderOptionLineOne}>Returns</div>
          <div className={styles.HeaderOptionLineTwo}>Orders</div>
        </div>
      </Link>

      <div className={styles.HeaderOption}>
        <div className={styles.HeaderOptionLineOne}>Your</div>
        <div className={styles.HeaderOptionLineTwo}>Prime</div>
      </div>

      <Link to="/checkout" className={styles.nav_links}>
        <div className={styles.HeaderOptionBasket}>
          <img className={styles.cart_icon} src={cartIcon} alt="cart-Icon" />
          <div className={styles.cart_conter_div}>
            5
          </div>
        </div>
      </Link>
    </div>
  );
};

export default NavBar;
