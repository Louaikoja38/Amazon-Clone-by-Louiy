import React from "react";
import styles from "./Order.module.css";
import moment from "moment";
import BasketProduct from "../checkout-components/BasketProduct";
import { useAuth } from "../../store/GlobalState";
import { NumericFormat } from "react-number-format";
const Order = ({ order }) => {
  return (
    <div className={styles.order}>
      <h2>Order</h2>
      <p className={styles.order_date}>{moment.unix(order.data.created).format("MMMM D YYYY, h:mma")}</p>
      <p className={styles.order_id}>
        <small>Order ID: {order.id}</small>
      </p>
      
      <div className={styles.order_items}>
        {order.data.basket?.map((item) => (
          <BasketProduct
            key={item.id}
            id={item.id}
            image={item.image}
            price={item.price}
            title={item.title}
            rating={item.rating}
            hiddenButton
          />
        ))}
      </div>

      <NumericFormat
        renderText={(value) => (
          <h3 className={styles.order_total}>Order Total: {value}</h3>
        )}
        decimalScale={2}
        value={order.data.amount / 100}
        displayType={"text"}
        thousandSeparator={true}
        prefix={"$"}
      />
    </div>
  );
};
export default Order;
