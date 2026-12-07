import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro/Intro";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";
import ContactWidget from "@/components/ContactWidget";
import WorkWidget from "@/components/WorkWidget";
import SkillsWidget from "@/components/SkillsWidget";
import { articles } from "@/data/articles";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">
      <div className="home-shell">
        <div className="home-content">
          <Navbar active="Home" />
          <main id="main-content">
            <Intro />
            <div className="home-grid">
              <section className="home-articles" aria-label="Notes on development and community">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} {...article} />
                ))}
              </section>
              <aside className="home-sidebar">
                <ContactWidget />
                <WorkWidget />
                <SkillsWidget />
              </aside>
            </div>
          </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}
