import Image from "next/image";
import Link from "next/link";
import styles from "../page.module.css";

export default function Footer() {
    return (
        <footer>
            <p className={styles.footer}>© 2025 Scarlet Carson. All rights reserved.</p>
        </footer>
    );
}