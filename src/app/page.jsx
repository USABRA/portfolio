import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro/Intro";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import SignupWidget from "@/components/SignupWidget";
import WorkWidget from "@/components/WorkWidget";
import SkillsWidget from "@/components/SkillsWidget";
import "./Home.css";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Portfolio - Home",
  description: "Home page of my portfolio.",
};

// The articles we show on the Home page
const articles = [
  {
    date: "December 25, 2023",
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue...",
  },
  {
    date: "December 25, 2023",
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue...",
  },
  {
    date: "December 25, 2023",
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue...",
  },
];

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-shell">
        <div className="home-content">
          <Navbar active="Home" />

          <Intro />

          <main className="home-grid">
            <section className="home-articles" aria-label="Articles">
              {articles.map((article, index) => (
                <ArticleCard
                  key={index}
                  date={article.date}
                  title={article.title}
                  text={article.text}
                />
              ))}
            </section>

            <aside className="home-sidebar">
              <SignupWidget />
              <WorkWidget />
              <SkillsWidget />
            </aside>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}