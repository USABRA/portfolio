import Navbar from "./Navbar";
import Footer from "./Footer";

// Next.js page components supply the active link and page content.
// eslint-disable-next-line react/prop-types
export default function PageShell({ active, children }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#18181b]">
        <div className="mx-auto w-full max-w-5xl px-6">
          <Navbar active={active} />
        </div>
        <main id="main-content" className="mx-auto w-full max-w-5xl flex-1 px-6 pb-20 pt-8 md:pt-12">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
