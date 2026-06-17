import { items } from "../app/data"; 
import Link from "next/link";
import Card from "./Card";
import styles from "./CardGrid.module.css";

export default function CardGrid() {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <Link 
          href={"/faves/" + item.id} 
          key={item.id} 
          style={{ textDecoration: "none", color: "inherit", display: "block" }}
        >
          <Card
            name={item.name}
            blurb={item.blurb}
            rating={item.rating}
            emoji={item.emoji}
          />
        </Link>
      ))}
    </div>
  );
}