import CardGrid from "../components/CardGrid";



export default function Home() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#0b0f19", color: "#ffffff", margin: 0, padding: "2rem" }}>
      <div style={{ textAlign: "center", margin: "1rem 0" }}>
        <h1>🎵 My Top 14 Heavy Rotation</h1>
        <p style={{ color: "#94a3b8", marginTop: "0.5rem" }}>
          The absolute finest tracks keeping my headphones busy right now.
        </p>
      </div>

      <CardGrid />
    </main>
  );
}
