import styles from "./BrandHeader.module.css";

// Tên app ở đầu màn hình, để người dùng biết mình đang ở đâu
export default function BrandHeader() {
  return (
    <div className={styles.brand}>
      <span className={styles.dot}></span>
      PomoHaven
    </div>
  );
}
