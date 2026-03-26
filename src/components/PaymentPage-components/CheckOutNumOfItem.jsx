import React from "react";
import styles from "./CheckOutNumOfItem.module.css";
import { useAuth } from "../../store/GlobalState";
import { Link } from "react-router-dom";
const CheckOutNumOfItem = () => {
  const { basket } = useAuth();
  return (
    <div className={styles.CheckOutNumOfItem_container}>
      <h1>
        Checkout <Link to="/checkout">({basket.length} items)</Link>{" "}
      </h1>
    </div>
  );
};

export default CheckOutNumOfItem;
