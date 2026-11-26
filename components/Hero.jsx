import Button from "./Button";
import KolamGrid from "./KolamGrid";

export default function Hero() {
  return (
    <section id="top" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h1 className="hero-rise font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Websites and brands people remember.
          </h1>
          <p className="hero-rise mt-6 max-w-md text-lg text-muted" style={{ "--d": "120ms" }}>
            Solai Studio is a small design agency in Chennai. We turn rough ideas into products that are clear, fast and good to look at.
          </p>
          <div className="hero-rise mt-8 flex flex-wrap gap-3" style={{ "--d": "240ms" }}>
            <Button href="#portfolio">View our work</Button>
            <Button href="#contact" variant="outline">
              Start a project
            </Button>
          </div>
        </div>
        <KolamGrid />
      </div>
    </section>
  );
}
