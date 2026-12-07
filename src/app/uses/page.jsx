import Navbar from "@/components/Navbar";
import UsesSections from "@/components/Uses/UsesSections";

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Portfolio - Uses",
  description: "Software, tools, and gear I use.",
};

export default function Uses() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-black">
      <div className="mx-auto flex min-h-screen max-w-[1280px] flex-col bg-white dark:bg-[#17171A] xl:ring-1 xl:ring-inset xl:ring-[#F4F4F5] dark:xl:ring-transparent">
        <div className="px-4 xl:px-24 xl:[&>header]:py-[18px]">
          <Navbar active="Uses" />
        </div>

        <main className="flex-1 px-4 pb-16 xl:px-36 xl:pt-6">
          <header className="mb-16 max-w-[680px] pt-6 xl:pt-0">
            <h1 className="text-[32px] font-bold leading-10 tracking-tight text-[#272729] dark:text-[#F4F4F5] sm:text-5xl sm:leading-[56px]">
              <span className="block">Software I use, gadgets I love,</span>

              <span className="block">and other things I recommend.</span>
            </h1>

            <p className="mt-8 text-base leading-7 text-[#52525B] dark:text-[#A1A1AA]">
              Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet
              consectetur adipiscing elit Ut et massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et
              massa mi Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi..
            </p>
          </header>

          <UsesSections />
        </main>
      </div>
    </div>
  );
}
