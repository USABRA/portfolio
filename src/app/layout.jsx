import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

// Apply the saved choice before the page is painted.
const initializeTheme = `
  (() => {
    let isDark = false;
    try {
      isDark = localStorage.getItem("portfolio-theme") === "dark";
    } catch {}
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  })();
`;

// Next.js provides the children prop for the root layout.
// eslint-disable-next-line react/prop-types
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script id="initialize-theme" dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
