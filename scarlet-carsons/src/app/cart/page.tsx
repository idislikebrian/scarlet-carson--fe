"use client";
import styles from "./page.module.css";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Link from "next/link";

const mockCart = [
  {
    id: 1,
    name: "Artbook Shelf Speaker",
    image: "/placeholder_01.jpg",
    price: 6000,
    quantity: 1,
  },
  {
    id: 2,
    name: "Denon x Ojas DL-103O, MC Phono Cartridge",
    image: "/placeholder_02.jpg",
    price: 550,
    quantity: 2,
  },
];

export default function Cart() {
  const handleQuantityChange = (id: number, value: number) => {
    console.log(`Quantity for ${id} changed to`, value);
  };

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Navigation />
        <div className={styles.content}>
          <h1>Your Cart</h1>
          <p className={styles.continueShopping}><Link href="/shop">Continue shopping</Link></p>

          <table className={styles.cartTable}>
            <thead className={styles.cartHeader}>
              <tr>
                <th>Product(s)</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {mockCart.map((item) => (
                <tr key={item.id} className={styles.cartRow}>
                  <td className={styles.productCol}>
                    <div className={styles.productInfo}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.productImage}
                      />
                      <div className={styles.productInfoText}>
                        <h3>{item.name}</h3>
                        <button className={styles.removeBtn}>Remove</button>
                      </div>
                    </div>
                  </td>

                  <td className={styles.priceCol}>
                    ${item.price.toLocaleString()}
                  </td>

                  <td className={styles.qtyCol}>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.id, Number(e.target.value))
                      }
                    />
                  </td>

                  <td className={styles.subtotalCol}>
                    ${(item.price * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.cartFooter}>
            <div className={styles.cartFooterGrid}>
              <div className={styles.cartFooterSubtotal}>
                <span className={styles.cartFooterSubtotalText}>Subtotal</span>
                <span className={styles.cartFooterSubtotalText}>$13,100</span>
              </div>

              <div className={styles.cartShipping}>
                <p>Taxes and shipping are calculated at checkout</p>
              </div>

              <div className={styles.cartAcceptance}>
                <p className={styles.cartAcceptanceText}>
                  <input type="checkbox" />I have read, understood and agreed to{" "}
                  <Link href="/terms" target="_blank">
                    Terms of Use
                  </Link>
                  ,{" "}
                  <Link href="/privacy" target="_blank">
                    Privacy Policy
                  </Link>
                  , and{" "}
                  <Link href="/return" target="_blank">
                    Return Policy
                  </Link>
                </p>
              </div>

              <div className={styles.cartCheckout}>
                <button className={styles.cartUpdateBtn}>Update</button>
                <button className={styles.cartCheckoutBtn}>Checkout</button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  );
}
