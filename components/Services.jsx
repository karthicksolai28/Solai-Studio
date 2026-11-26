import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <SectionHeading
          title="What we do"
          intro="Four things we do well, from the first sketch to the launch day."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
