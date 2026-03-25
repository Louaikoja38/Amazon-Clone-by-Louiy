import React from "react";
import styles from "./NavBar.module.css";
import { Link } from "react-router-dom";
import cartIcon from "../../assets/icons/shopping-cart.png";
import { useAuth } from "../../store/GlobalState";
import { auth } from "../../services/firebase";
const NavBar = () => {
  const { user, basket } = useAuth();
  console.log("Header User State:", user?.email);
  const handleAuth = () => {
    auth.signOut();
  };
  return (
    <div className={styles.navDiv}>
      <Link to={!user && "/login"} className={styles.nav_links}>
        <div className={styles.HeaderOption} onClick={handleAuth}>
          <div className={styles.HeaderOptionLineOne}>
            Hello {user ? `${user.email}` : "Guest"}
          </div>
          <div className={styles.HeaderOptionLineTwo}>
            {user ? "Sign Out" : "Sign In"}
          </div>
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
          <div className={styles.cart_conter_div}>{basket?.length}</div>
        </div>
      </Link>
    </div>
  );
};

export default NavBar;
