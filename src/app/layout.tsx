import "./globals.css";

export const metadata = {
  title: "Aqua Blue Project",
  description: "Fresh White and Aqua Blue Water Theme Project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌊 Aqua Blue Project</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Aqua Blue Project | Flow Like Water 💧</footer>
      </body>
    </html>
  );
}
