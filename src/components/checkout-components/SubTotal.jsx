import React from "react";
import styles from "./SubTotal.module.css";
import { NumericFormat } from "react-number-format";
import { useAuth } from "../../store/GlobalState";
import { getBasketTotal } from "../../store/AppReducer";

const SubTotal = () => {
  const { basket } = useAuth();

  return (
    <div className={styles.SubTotal_container}>
      <NumericFormat
        renderText={(value) => (
          <>
            <p>
              Subtotal ({basket.length} items): <strong>{value}</strong>
            </p>
          </>
        )}
        decimalScale={2}
        value={getBasketTotal(basket)} // القيمة الرقمية
        displayType={"text"}
        thousandSeparator={true}
        prefix={"$"}
      />
    </div>
  );
};

export default SubTotal;
