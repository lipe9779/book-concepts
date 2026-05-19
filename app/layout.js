import "./globals.css";

export const metadata = {
  title: "Book Concepts - Estrai le lezioni chiave dei libri",
  description: "App che utilizza l'IA per estrarre i 5 concetti chiave da qualsiasi libro in lingua italiana.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
