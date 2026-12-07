/* eslint-disable react/prop-types */

export default function UsesGroup({ id, title, items }) {
  return (
    <section
      aria-labelledby={`uses-${id}-heading`}
      className="flex flex-col gap-6 xl:flex-row xl:justify-between xl:gap-0 xl:border-l xl:border-[#F4F4F5] xl:pl-6 dark:xl:border-[#3F3F46]/40"
    >
      <h2 id={`uses-${id}-heading`} className="text-sm font-semibold leading-6 text-[#272729] dark:text-[#F4F4F5]">
        {title}
      </h2>

      <div className="flex w-full flex-col gap-16 xl:w-[738px]">
        {items.map((item) => (
          <article key={item.id} className="flex w-full flex-col gap-2 xl:w-[577px]">
            <h3 className="text-base font-semibold leading-7 text-[#272729] dark:text-[#F4F4F5]">{item.name}</h3>
            <p className="text-sm leading-6 text-[#52525B] dark:text-[#A1A1AA]">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
