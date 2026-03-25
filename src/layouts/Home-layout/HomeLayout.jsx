import React from "react";
import styles from "./HomeLayout.module.css";
import HomeBackgroundImg from "../../components/home-components/HomeBackgroundImg";
import HomeRow from "./HomeRow";
import Product from "../../components/home-components/Product";
import shortid from "shortid";
import productImage1 from "../../assets/images/Product_1.png";
import productImage2 from "../../assets/images/Product_2.png";
import productImage3 from "../../assets/images/Product_3.png";
import productImage4 from "../../assets/images/Product_4.png";
import productImage5 from "../../assets/images/Product_5.png";
import productImage6 from "../../assets/images/Product_6.png";
const HomeLayout = () => {
  return (
    <div className={styles.home_layout}>
      <HomeBackgroundImg />
      <div className={styles.products_container}>
        <HomeRow>
          <Product
            id={shortid.generate()}
            image={productImage1}
            price={64}
            title={
              "Razer Kraken Tournament Edition THX 7.1 Surround Sound Gaming Headset: Retractable Noise Cancelling Mic - USB DAC -  For PC, PS4, PS5, Nintendo Switch, Xbox One, Xbox Series X & S, Mobile – Black"
            }
            rating={5}
          />
          <Product
            id={shortid.generate()}
            image={productImage2}
            price={682.95}
            title="Lenovo - 2021 - IdeaPad 3 - Gaming Laptop - AMD Ryzen 5 5600H - 8GB RAM - 256GB Storage - NVIDIA GeForce GTX 1650-15.6 FHD Display - Windows 11 Home"
            rating={4}
          />
        </HomeRow>
        <HomeRow>
          <Product
            id={shortid.generate()}
            image={productImage3}
            price={449}
            title="Fujitsu ScanSnap iX1600 Wireless or USB High-Speed Cloud Enabled Document, Photo & Receipt Scanner with Large Touchscreen and Auto Document Feeder for Mac or PC, White"
            rating={5}
          />
          <Product
            id={shortid.generate()}
            image={productImage4}
            price={229}
            title="Meta Quest 2 — Advanced All-In-One Virtual Reality Headset — 128 GB"
            rating={3}
          />
          <Product
            id={shortid.generate()}
            image={productImage5}
            price={239}
            title="MeLE PCG02 Fanless Mini PC Stick Windows 11 Pro J4125 8GB/128GB Portable Mini Desktop Computer Stick Business & Home Video Support HDMI 4K 60Hz, BT4.2, 2.4G/5.8G Dual Band Wi-Fi, USB, Ethernet..."
            rating={5}
          />
        </HomeRow>
        <HomeRow>
          <Product
            id={shortid.generate()}
            image={productImage6}
            price={(1, 142)}
            title="SAMSUNG Galaxy S22 Ultra Cell Phone, Factory Unlocked Android Smartphone, 128GB, 8K Camera & Video, Brightest Display Screen, S Pen, Long Battery Life, Fast 4nm Processor, US Version, Phantom Black"
            rating={5}
          />
        </HomeRow>
      </div>
    </div>
  );
};

export default HomeLayout;
