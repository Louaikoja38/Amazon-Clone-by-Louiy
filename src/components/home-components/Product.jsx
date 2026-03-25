import React from "react";
import styles from "./Product.module.css";
import starIcon from "../../assets/icons/star-icon.png";
import ButtonAddToBasket from "./ButtonAddToBasket";
const Product = ({ id, image, price, title, rating }) => {
  return (
    <div className={styles.product_div}>
      <div className={styles.product_info}>
        <div className={styles.product_title}>{title}</div>
        <div className={styles.product_price}>${price}</div>
        <div className={styles.product_rating}>
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p>
                <img src={starIcon} alt="star_icon" />
              </p>
            ))}
        </div>
        <img src={image} alt="Product_image" />
      </div>
      <ButtonAddToBasket
        id={id}
        image={image}
        price={price}
        title={title}
        rating={rating}
      />
    </div>
  );
};

export default Product;
