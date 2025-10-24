import Footer from "@/app/components/Footer";
import Navigation from "../../components/Navigation";
import styles from "./page.module.css";
import Image from "next/image";

export default function Product() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Navigation />
        <div className={styles.content}>
            <div className={styles.productInfo}>
                <div>
                    <h2 className={styles.productName}>
                    Product Name Klipsch x Ojas kO-R1
                    </h2>
                    <div className={styles.productSpecs}>
                    <br />
                    <span>Product description</span>
                    <div>
                        <span>$8,498.00</span>
                    </div>
                    <br />
                    <span className={styles.serial}>KO-R1-PG</span>
                    <div className={styles.buyButtonContainer}>
                        <button className={styles.buyButton}>Buy</button>
                    </div>
                    </div>
                </div>
                <div>
                    <h2>Details</h2>
                    <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
                    nec metus vel ante vestibulum placerat. Nullam nec metus vel ante
                    vestibulum placerat.
                    </p>
                </div>
            </div>

            <div className={styles.productImage}>
                <div className={styles.productImageMain}>
                    <Image src="/placeholder_01.jpg" alt="Product" width={600} height={600}/>
                </div>
                <div className={styles.productImageGallery}>
                    <ul>
                        <li>
                            <Image src="/placeholder_01.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_02.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_03.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_04.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_05.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_06.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_07.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_08.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_09.jpg" alt="Product" width={250} height={250}/>
                        </li>
                        <li>
                            <Image src="/placeholder_10.jpg" alt="Product" width={250} height={250}/>
                        </li>
                    </ul>
                </div>
            </div>
          
        </div>
        <Footer />
      </main>
    </div>
  );
}
