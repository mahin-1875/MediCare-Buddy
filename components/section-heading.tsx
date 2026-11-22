export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight text-teal-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-slate-600">{subtitle}</p>
    </div>
  );
}