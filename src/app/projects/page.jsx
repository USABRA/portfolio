import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Portfolio - Projects",
  description: "Things I’ve made trying to put my dent in the universe.",
};

// The six sample projects shown in the design.
const projects = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  name: "Company",
  description: "Creating technology to empower civilians to explore space on their own terms.",
  url: "https://company.com",
}));

export default function Projects() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A]">
        {/* Shared navigation and theme switcher */}
        <div className="mx-auto w-full max-w-[1120px] px-4 [&>header]:h-20 [&>header]:items-start">
          <Navbar active="Projects" />
        </div>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-8 md:pb-16 md:pt-6">
          {/* Page title and introduction */}
          <div className="max-w-2xl">
            <h1 className="text-[32px] font-bold leading-10 tracking-[-0.0032px] text-[#272729] dark:text-[#F4F4F5] md:text-5xl md:leading-[56px] md:tracking-[-0.008px]">
              Things I’ve made trying to put my dent in the universe.
            </h1>

            <p className="mt-6 text-base leading-7 text-zinc-500 dark:text-zinc-400">
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet
              consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et
              massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi..
            </p>
          </div>

          {/* Three cards on mobile and six on larger screens, matching the reference */}
          <ul aria-label="Projects" className="mt-6 grid grid-cols-1 gap-x-8 md:mt-0 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <li
                key={project.id}
                className={
                  index < 3
                    ? "px-14 pb-8 pt-6 max-[374px]:px-8 md:p-8"
                    : "hidden px-14 pb-8 pt-6 max-[374px]:px-8 md:block md:p-8"
                }
              >
                {/* Company logo */}
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-700"
                >
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="16" fill="#FF3B6B" />
                    <path d="M11.5 10.5V21.5M20.5 10.5V21.5M11.5 16H20.5" stroke="white" strokeWidth="2.5" />
                    <circle cx="16" cy="10.5" r="1.25" fill="white" />
                    <circle cx="16" cy="21.5" r="1.25" fill="white" />
                  </svg>
                </div>

                <h2 className="mt-2 text-base font-bold leading-7 text-[#272729] dark:text-[#F4F4F5]">
                  {project.name}
                </h2>

                <p className="mt-4 text-sm leading-6 text-zinc-500 dark:text-zinc-400">{project.description}</p>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex max-w-full items-center gap-2 rounded-sm text-sm leading-6 text-zinc-700 hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 dark:text-zinc-300 dark:hover:text-teal-400 dark:focus-visible:outline-teal-400"
                >
                  <svg
                    aria-hidden="true"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <path d="M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2" />
                    <path d="M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2" />
                  </svg>
                  <span className="break-all">{project.url}</span>
                </a>
              </li>
            ))}
          </ul>
        </main>

        {/* Shared footer */}
        <Footer />
      </div>
    </div>
  );
}
