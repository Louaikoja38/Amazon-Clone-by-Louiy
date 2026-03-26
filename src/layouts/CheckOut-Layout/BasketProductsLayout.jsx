import React from "react";
import styles from "./BasketProductsLayout.module.css";
import { useAuth } from "../../store/GlobalState";
import BasketProducts from "../../components/checkout-components/BasketProducts";
import checkoutImgAD from "../../assets/images/checkoutAd.jpg";
const BasketProductsLayout = () => {
  const { user } = useAuth();

  return (
    <div className={styles.BasketProductsLayout_div}>
      <img src={checkoutImgAD} alt="" />
      <div className={styles.hello_title}>
        <p>
          Hello, <strong>{user?.email}</strong>
        </p>
        <h2>Your Shopping Basket</h2>{" "}
      </div>
      <hr />
      <BasketProducts />
    </div>
  );
};

export default BasketProductsLayout;
