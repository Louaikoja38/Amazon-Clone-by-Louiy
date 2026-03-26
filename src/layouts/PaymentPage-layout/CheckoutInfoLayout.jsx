import { React, useEffect } from "react";
import styles from "./CheckoutInfoLayout.module.css";
import { useAuth } from "../../store/GlobalState";
import BasketProduct from "../../components/checkout-components/BasketProduct";
import { getBasketTotal } from "../../store/AppReducer";
import { NumericFormat } from "react-number-format";
import { CardElement } from "@stripe/react-stripe-js";
import axios from "../../services/axios.js";
const CheckoutInfoLayout = () => {
  const { user, basket } = useAuth();
  const [clientSecret, setClientSecret] = useState();
  const [error, setError] = useState(null);
  const [disabled, setDisabled] = useState(true);
  const [succeeded, setSucceeded] = useState(flase);
  const [processing, setProcessing] = useState("");
  const stripe = useStripe();
  const elements = useElements();
  useEffect(() => {
    const getClientSecret = async () => {
      const response = await axios({
        method: "post",
        url: `/payments/create?total=${getBasketTotal(basket) * 100}`,
      });
      setClientSecret(response.data.clientSecret);
      return response;
    };
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  const handleChange = () => {};
  return (
    <div className={styles.CheckoutInfoLayout_container}>
      <div className={styles.payment_section_row_container}>
        <div className={styles.section_row_title}>
          <h3>Delivery Address</h3>
        </div>

        <div>
          <p>{user?.email}</p>
          <p>Aleppo, Syria</p>
        </div>
      </div>
      <hr />
      <div className={styles.payment_section_row_container}>
        <div className={styles.section_row_title}>
          <h3>Review items and delivery</h3>
        </div>
        <div>
          {basket.map((item) => (
            <BasketProduct
              id={item.id}
              image={item.image}
              price={item.price}
              title={item.title}
              rating={item.rating}
            />
          ))}
        </div>
      </div>
      <hr />
      <div className={styles.payment_section_row_container}>
        <div className={styles.section_row_title}>
          <h3>Payment Method</h3>
          <form onSubmit={handleSubmit}>
            <CardElement onChange={handleChange} />
            <NumericFormat
              renderText={(value) => (
                <>
                  <p>
                    Order Total: <strong>{value}</strong>
                  </p>
                </>
              )}
              decimalScale={2}
              value={getBasketTotal(basket)} // القيمة الرقمية
              displayType={"text"}
              thousandSeparator={true}
              prefix={"$"}
            />
            <button type="submit">
              <span>Buy Now</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutInfoLayout;
