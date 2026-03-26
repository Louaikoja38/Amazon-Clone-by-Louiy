import React from "react";
import styles from "./ProceedToCheckout.module.css";
import SubTotal from "./SubTotal";
import { useNavigate } from "react-router-dom";
const ProceedToCheckout = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.proceedToCheckout_container}>
      <SubTotal />
      <small className="subtotal__gift">
        <input type="checkbox" /> This order contains a gift
      </small>
      <button 
        onClick={() => {
          navigate("/payment");
        }}
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

export default ProceedToCheckout;
