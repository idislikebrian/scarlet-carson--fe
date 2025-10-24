import Image from "next/image";
import Link from "next/link";
import styles from "./Navigation.module.css";
import LocalTime from "./LocalTime";
import MouseTracker from "./MouseTracker";

export default function Navigation() {
    return (
        <nav>
            <div className={styles.logo}>
                <Link href="/"><h1>Scarlet Carson</h1></Link>
                <p>General Store curated by <Link href="https://wearecobalt.net" target="_blank">Cobalt</Link></p>
            </div>
            <div className={styles.nav}>
                <Link href="/info">Info</Link>
                <Link href="/follow">Follow</Link>
            </div>
            <div className={styles.tools}>
            <div className={styles.sections}>
                {/* <Link href="/login">Login</Link> */}
                <Link href="/wishlist">Wishlist</Link>
                <Link href="/cart">Bag</Link>
                <Link href="/service">Customer Service</Link>
            </div>
            <div className={styles.sections}>
                <Link href="/feed">Feed</Link>
                <LocalTime />
                <MouseTracker />
            </div>
            </div>
        </nav>
    );
}