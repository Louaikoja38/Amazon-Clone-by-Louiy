import React from "react";
import styles from "./BasketProduct.module.css";
import starIcon from "../../assets/icons/star-icon.png";
import { useAuth } from "../../store/GlobalState";
const BasketProduct = ({ id, image, price, title, rating, hiddenButton }) => {
  const { dispatch } = useAuth();
  const removeFromBasket = () => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };
  return (
    <div className={styles.basket_product_container} key={id}>
      <div className={styles.product_img}>
        <img src={image} alt="product_img" />
      </div>
      <div className={styles.product_info}>
        <p>{title}</p>
        <p>${price}</p>
        <p className={styles.star_icon_container}>
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p>
                <img src={starIcon} alt="star_icon" />
              </p>
            ))}
        </p>
        {!hiddenButton && (
          <button type="button" onClick={removeFromBasket}>
            Remove From Basket
          </button>
        )}
      </div>
    </div>
  );
};

export default BasketProduct;
