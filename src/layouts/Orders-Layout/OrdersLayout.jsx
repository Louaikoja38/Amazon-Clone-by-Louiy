import React, { useEffect, useState } from "react";
import styles from "./OrdersLayout.module.css";
import { useAuth } from "../../store/GlobalState";
import { db } from "../../services/firebase";
import Order from "../../components/orders-components/Order";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
const OrdersLayout = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();
  useEffect(() => {
    if (user) {
      const collRef = collection(db, "users", user?.uid, "orders");
      const orderedRef = query(collRef, orderBy("created", "desc"));
      onSnapshot(orderedRef, (querySnapshot) => {
        setOrders(
          querySnapshot.docs.map((doc) => ({
            id: doc.id,
            data: doc.data(),
          })),
        );
      });
    } else {
      setOrders([]);
    }
  }, [user]);
  return (
    <div className={styles.orders_container}>
      <h1>Your Orders</h1>
      <div className={styles.orders_list}>
        {user ? (
          orders.length > 0 ? (
            orders.map((order) => <Order key={order.id} order={order} />)
          ) : (
            <p className={styles.no_orders_msg}>You have no orders yet.</p>
          )
        ) : (
          <p className={styles.no_orders_msg}>
            Please sign in to see your orders.
          </p>
        )}
      </div>
    </div>
  );
};

export default OrdersLayout;
