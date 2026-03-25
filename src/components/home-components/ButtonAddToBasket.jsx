import React from "react";
import styles from "./ButtonAddToBasket.module.css";
import { useAuth } from "../../store/GlobalState";
import { log } from "firebase/firestore/pipelines";
const ButtonAddToBasket = ({ id, image, price, title, rating }) => {
  const { dispatch, basket } = useAuth();
  const addToBasket = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: {
        id: id,
        image: image,
        price: price,
        title: title,
        rating: rating,
      },
    });
  };
  console.log(basket);

  return (
    <div className={styles.product_add_button}>
      <button
        type="button"
        className={styles.product_add_button}
        onClick={addToBasket}
      >
        Add to basket
      </button>
    </div>
  );
};

export default ButtonAddToBasket;
