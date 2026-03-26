import React from "react";
import styles from "./CheckOutLayout.module.css";
import BasketProductsLayout from "./BasketProductsLayout";
import ProceedToCheckout from "../../components/checkout-components/ProceedToCheckout";
const CheckOutLayout = () => {
  return (
    <div className={styles.checkout_layout}>
      <BasketProductsLayout />
      <ProceedToCheckout />
    </div>
  );
};

export default CheckOutLayout;
