import Link from "next/link";

export const metadata = {
  title: "Películas - SPA con SSR",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <header style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
          <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Link href="/">Inicio</Link>
            <Link href="/search">Buscar</Link>
          </nav>
        </header>
        <main style={{ padding: 16 }}>{children}</main>
      </body>
    </html>
  );
}
