import { items } from "../../data";
import Link from "next/link";
import styles from "./movie.module.css";

export default async function TrackDetail({ params }) {
  const { id } = await params;
  
  // FIXED LINE: Closed the parameters completely with ));
  const track = items.find((item) => String(item.id) === String(id));

  // If the song ID doesn't exist in your array list
  if (!track) {
    return (
      <main className={styles.notFoundContainer}>
        <h2>🎵 Song Not Found</h2>
        <p>Sorry, that track doesn't exist in your collection.</p>
        <Link href="/" className={styles.linkText}>
          Go Back Home
        </Link>
      </main>
    );
  }

  // Render the beautiful music track details cleanly
  return (
    <main className={styles.container}>
      
      <Link href="/" className={styles.backButton}>
        ← Back to Playlist
      </Link>

      <div className={styles.headerSection}>
        <span className={styles.largeEmoji}>{track.emoji}</span>
        <h1 className={styles.movieTitle}>{track.name}</h1>
        <div className={styles.starRating}>
          {"★".repeat(track.rating)}
        </div>
      </div>

      <p className={styles.description}>
        {track.blurb}
      </p>

    </main>
  );
}
