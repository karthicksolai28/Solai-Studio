import { serviceIcons } from "./icons";

export default function ServiceCard({ title, description, icon }) {
  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-[#101828]">
        {serviceIcons[icon]}
      </div>
      <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
      <p className="mt-2 text-muted">{description}</p>
    </article>
  );
}
