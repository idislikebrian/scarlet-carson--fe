import styles from "./page.module.css";
import Navigation from "./components/Navigation";
import Link from "next/link";
import Footer from "./components/Footer";

export default function Home() {
  const mockProducts = [
    {
      id: 1,
      name: "Auralis Studio Monitor",
      price: 4200,
      image: "/placeholder_01.jpg",
      serial: "AF-9823-761",
    },
    {
      id: 2,
      name: "OroTone Reference Headphones",
      price: 780,
      image: "/placeholder_02.jpg",
      serial: "OR-412-8573",
    },
    {
      id: 3,
      name: "Cobalt Precision DAC v2",
      price: 1299,
      image: "/placeholder_03.jpg",
      serial: "CB-6728-401",
    },
    {
      id: 4,
      name: "Maranta Tube Preamp Classic",
      price: 1950,
      image: "/placeholder_04.jpg",
      serial: "MT-5382-990",
    },
    {
      id: 5,
      name: "Velinor Integrated Amplifier 50W",
      price: 2350,
      image: "/placeholder_05.jpg",
      serial: "VL-230-7851",
    },
    {
      id: 6,
      name: "Radiant Turntable MKII",
      price: 2600,
      image: "/placeholder_06.jpg",
      serial: "RT-8810-442",
    },
    {
      id: 7,
      name: "Obsidian Ribbon Microphone",
      price: 1150,
      image: "/placeholder_07.jpg",
      serial: "OB-7321-607",
    },
    {
      id: 8,
      name: "Zenith Sound Diffuser Panel",
      price: 425,
      image: "/placeholder_08.jpg",
      serial: "ZN-5408-112",
    },
  ];

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Navigation />

        <div className={styles.content}>
          
         <div className={styles.productContainer}>
            {mockProducts.map((product) => (
              <Link className={styles.productLink} href={`/shop/${product.id}`}>
              <div key={product.id} className={styles.product}>
                <div className={styles.productInfo}>
                  <h2>{product.name}</h2>
                  <button className={styles.buyButton}>Buy</button>
                </div>
                <p className={styles.price}>${product.price}</p>
                <p className={styles.serial}>{product.serial}</p>
                <div className={styles.imageContainer}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className={styles.image}
                  />
                </div>
              </div>
              </Link>
            ))}
          </div>
        </div>
        <Footer />
      </main>
    </div>
  );
}
