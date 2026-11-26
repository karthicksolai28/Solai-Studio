import Image from "next/image";

export default function ProjectCard({ title, category, image, alt }) {
  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface transition group-hover:border-brand">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
      <p className="text-muted">{category}</p>
    </article>
  );
}
