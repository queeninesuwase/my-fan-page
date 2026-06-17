import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <main className={styles.pageWrapper}>
      <div className={styles.container}>
        <h1 className={styles.title}>🎵 About My Page</h1>
        
        <p className={styles.text}>
          Hi! I'm <span className={styles.highlight}>Queen</span>, and this is my curated digital 
          collection of my absolute favorite songs. 
        </p>
        
        <p className={styles.secondParagraph}>
          I built this space to showcase 14 timeless tracks that have left a major impression on me. 
          I would like to invite you all to explore the gallery and check out my personal notes on their vibes. 
          You are all welcome!
        </p>
      </div>
    </main>
  );
}