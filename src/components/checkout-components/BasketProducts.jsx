import React from "react";
import styles from "./BasketProducts.module.css";
import { useAuth } from "../../store/GlobalState";
import BasketProduct from "./BasketProduct";
import { useNavigate } from "react-router-dom";
const BasketProducts = () => {
  const { basket } = useAuth();
  const navigate = useNavigate();
  return (
    <div className={styles.BasketProducts_container}>
      {basket.length > 0 ? (
        basket.map((item) => (
          <BasketProduct
            id={item.id}
            image={item.image}
            price={item.price}
            title={item.title}
            rating={item.rating}
          />
        ))
      ) : (
        <div className={styles.empty_basket}>
          <img
            src="https://m.media-amazon.com/images/G/01/cart/empty/kettle-desaturated._CB445243794_.svg"
            alt="Empty Basket"
            className={styles.empty_image}
          />
          <div className={styles.empty_text}>
            <h2>Your Amazon Basket is empty</h2>
            <p>
              You have no items in your basket. To buy one or more items, click
              "Add to basket" next to the item.
            </p>
            <button onClick={() => navigate("/")}>Continue Shopping</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BasketProducts;
