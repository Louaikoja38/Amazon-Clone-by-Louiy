import React from "react";
import styles from "./LoginLayout.module.css";
const LoginLayout = () => {
  return (
    <div className={styles.Login_Layout_div}>
      <h1>Sign in</h1>
      <form className={styles.login_form}>
        <h5 >Email</h5>
        <input type="email" name="" id="" />
        <h5>Password</h5>
        <input type="password" name="" id="" />
        <button className={styles.login_button} type="submit">
          Sign in
        </button>
        <p className={styles.login_p}>
          By continuing, you agree to Amazon's Fake Clone Conditions of Use and
          Privacy Notice.
        </p>
        <button> Create your Amazon Account</button>
      </form>
    </div>
  );
};

export default LoginLayout;
