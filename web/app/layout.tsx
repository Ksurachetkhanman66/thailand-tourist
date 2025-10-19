export const metadata = { title: "Thailand Tourist", description: "Tourist places in Thailand" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f7f7f8" }}>
        <header style={{ background: "#0ea5e9", color: "white", padding: "14px 20px" }}>
          <h1 style={{ margin: 0, fontSize: 20 }}>Thailand Tourist</h1>
        </header>
        <main style={{ maxWidth: 980, margin: "24px auto", padding: "0 16px" }}>{children}</main>
        <footer style={{ textAlign: "center", padding: 16, color: "#6b7280" }}>© {new Date().getFullYear()} Thailand Tourist</footer>
      </body>
    </html>
  );
}
