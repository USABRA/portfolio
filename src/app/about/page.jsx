import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutContactLinks from "@/components/About/AboutContactLinks";

// Route metadata is required alongside the page in the Next.js app router.
// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Portfolio - About",
  description: "The about page of my portfolio.",
};

const biographyParagraph =
  "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi..";

const biographyParagraphs = [
  biographyParagraph,
  biographyParagraph,
  biographyParagraph,
  biographyParagraph,
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A] xl:ring-1 xl:ring-inset xl:ring-[#F4F4F5] dark:xl:ring-transparent">
        <div className="px-4 xl:px-24 xl:[&>header]:py-[18px]">
          <Navbar active="About" />
        </div>

        <main className="flex-1 px-4 pb-16 xl:px-36 xl:pb-16 xl:pt-6">
          <div className="grid grid-cols-1 gap-y-6 pt-6 xl:grid-cols-[464px_464px] xl:grid-rows-[452px_348px] xl:gap-x-16 xl:gap-y-6 xl:pt-0 dark:xl:grid-rows-[474px_326px] dark:xl:gap-x-6">
            <figure className="relative aspect-[392/452] w-full overflow-hidden xl:col-start-2 xl:row-start-1 xl:aspect-auto xl:h-[452px] xl:rounded-xl dark:xl:h-[474px] dark:xl:w-[462px]">
              <Image
                src="/about/portrait.png"
                alt="Portrait of Jane"
                width={1024}
                height={999}
                sizes="(min-width: 1280px) 464px, 100vw"
                className="absolute left-[-33.27%] top-[-0.04%] h-[125.35%] w-[148.16%] max-w-none xl:left-[-20.21%] xl:top-[-0.07%] xl:h-[123.14%] xl:w-[122.95%] dark:xl:left-[-24.03%] dark:xl:top-[-0.04%] dark:xl:h-[124.76%] dark:xl:w-[131.26%]"
              />
            </figure>

            <section
              aria-labelledby="about-heading"
              className="flex flex-col gap-6 xl:col-start-1 xl:row-span-2 xl:row-start-1"
            >
              <h1
                id="about-heading"
                className="text-[32px] font-bold leading-10 tracking-[-0.0032px] text-[#272729] dark:text-[#F4F4F5] xl:text-5xl xl:leading-[56px] xl:tracking-[-0.008px]"
              >
                <span className="dark:hidden xl:dark:block">
                  I’m Jane. I live in New York City, where I develop the future.
                </span>

                <span className="hidden dark:block xl:dark:hidden">
                  <span className="block">Software engineer, father, and</span>
                  <span className="block">believer</span>
                </span>
              </h1>

              {biographyParagraphs.map((paragraph, index) => (
                <p
                  key={`biography-${index + 1}`}
                  className="text-base leading-7 text-[#52525B] dark:text-[#A1A1AA]"
                >
                  {paragraph}
                </p>
              ))}
            </section>

            <div className="xl:col-start-2 xl:row-start-2">
              <AboutContactLinks />
            </div>
          </div>
        </main>

        {/* Shared footer (Caio) */}
        <Footer />
      </div>
    </div>
  );
}
