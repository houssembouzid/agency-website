export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl">
      <h2 className="heading text-3xl md:text-[2.75rem]">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-8 text-muted">{intro}</p>}
    </div>
  );
}
