export default function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-12 text-center md:mb-16">
      {label && (
        <span className="mb-3 inline-block rounded-full bg-purple-100 px-4 py-1.5 text-sm font-medium text-purple-700">
          {label}
        </span>
      )}
      <h2 className="font-heading text-3xl font-bold tracking-tight text-navy md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
