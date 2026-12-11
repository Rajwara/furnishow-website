import Link from "next/link";
import Photo from "./Photo";
import { Eyebrow } from "./SectionHeading";
import { images } from "@/lib/images";

type Space = { n: string; name: string; desc: string; img: string; ratio: string };

const SpaceCard = ({ s }: { s: Space }) => (
  <Link href="/#products" className="group block">
    <div className={`relative overflow-hidden rounded-2xl ${s.ratio}`}>
      <Photo src={s.img} alt={s.name} sizes="(min-width:768px) 33vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="mt-3 flex items-baseline gap-3 border-b border-line pb-3">
      <span className="text-[10px] font-semibold text-accent">{s.n}</span>
      <div>
        <h3 className="text-lg font-semibold tracking-tight">{s.name}</h3>
        <p className="text-[11px] text-muted">{s.desc}</p>
      </div>
    </div>
  </Link>
);

const living = { n: "01", name: "Living Room", desc: "Sofas, armchairs & statement accent pieces", img: images.spaceLiving, ratio: "aspect-[4/5]" };
const bedroom = { n: "02", name: "Bedroom", desc: "Beds, nightstands & calming textures", img: images.spaceBedroom, ratio: "aspect-[4/5]" };
const dining = { n: "03", name: "Dining", desc: "Tables, chairs & elegant sideboards", img: images.spaceDining, ratio: "aspect-[4/3]" };
const office = { n: "04", name: "Home Office", desc: "Desks, task chairs & bookcases", img: images.spaceOffice, ratio: "aspect-[4/3]" };
const storage = { n: "05", name: "Storage", desc: "Shelving, cabinets & smart organizers", img: images.spaceStorage, ratio: "aspect-[4/3]" };

export default function BrowseBySpace() {
  return (
    <section id="spaces" className="bg-ivory py-24">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow num="02">Explore</Eyebrow>
            <h2 className="heading mt-3 text-3xl sm:text-4xl">Browse by Space</h2>
          </div>
          <p className="max-w-[200px] text-[11px] leading-relaxed text-muted sm:text-right">
            Carefully curated furniture for every room in your home.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-6">
            <SpaceCard s={living} />
            <SpaceCard s={storage} />
          </div>
          <div className="md:pt-14">
            <SpaceCard s={bedroom} />
          </div>
          <div className="flex flex-col gap-6 md:pt-2">
            <SpaceCard s={dining} />
            <SpaceCard s={office} />
          </div>
        </div>
      </div>
    </section>
  );
}
