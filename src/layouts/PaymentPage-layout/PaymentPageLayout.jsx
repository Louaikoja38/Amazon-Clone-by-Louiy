import React from "react";
import styles from "./PaymentPageLayout.module.css";
import CheckOutNumOfItem from "../../components/PaymentPage-components/CheckOutNumOfItem";
import CheckoutInfoLayout from "./CheckoutInfoLayout";
const PaymentPageLayout = () => {
  return (
    <div className={styles.PaymentPageLayout_container}>
      <CheckOutNumOfItem />
      <CheckoutInfoLayout />
    </div>
  );
};

export default PaymentPageLayout;
