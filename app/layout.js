
import "./globals.css";

export const metadata = {
  title: {
    default: "FAVYS-GLAM MART",
    template: "%s | FAVYS-GLAM MART",
  },
  description:
    "Shop everyday provisions and household essentials at FAVYS-GLAM MART.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
