import "./globals.css";
import Nav from "../components/Nav";

export const metadata = {
  title: "🎵 Queen's Heavy Rotation",
  description: "My top 14 favorite R&B and pop music tracks.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ backgroundColor: "#0b0f19", margin: 0, padding: 0 }}>
      <body style={{ backgroundColor: "#0b0f19", color: "#ffffff", margin: 0, padding: 0, minHeight: "100vh" }}>
        <Nav />
        {children}
       <footer style={{ marginTop: "0.2rem", paddingBottom: "0.5rem", textAlign: "center", color: "#555", backgroundColor: "#0b0f19", fontSize: "0.8rem" }}>
  Built with Next.js 💙
</footer>
      </body>
    </html>
  );
}