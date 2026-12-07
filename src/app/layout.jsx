import "./globals.css";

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

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  metadataBase: new URL("https://usabra.github.io/portfolio/"),
  title: { default: "Caio Ligabo | Software Engineering Student", template: "%s | Caio Ligabo" },
  description:
    "Caio Ligabo’s portfolio: software engineering at Ensign College, web projects, Lumina Connection, and the Innovation Club.",
  authors: [{ name: "Caio Ligabo" }],
};

// Next.js provides the children prop for the root layout.
// eslint-disable-next-line react/prop-types
export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script id="initialize-theme" dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
