import React from "react";
import styles from "./PaymentPageLayout.module.css";
import CheckOutNumOfItem from "../../components/PaymentPage-components/CheckOutNumOfItem";
import CheckoutInfoLayout from "./CheckoutInfoLayout";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
const PaymentPageLayout = () => {
  const stripePromise = loadStripe(
    "pk_test_51TFyIVFVRgcHtEVVi7nJCg9l1kxCIamDeF7nJTGB8h20Jm8qPPoseElMGwR9qJ6y3kFkxMGs9P44n0Jjd03BiyIT004TwYGnbQ",
  );
  return (
    <div className={styles.PaymentPageLayout_container}>
      <CheckOutNumOfItem />
      <Elements stripe={stripePromise}>
        <CheckoutInfoLayout />
      </Elements>{" "}
    </div>
  );
};

export default PaymentPageLayout;
