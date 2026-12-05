import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import GalleryVideo from "@/components/GalleryVideo";
import { getSocialUrl } from "@/lib/services/social";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/gallery",
  "Food Photos from Our Franklin Square Kitchen",
  "Photos from the En Llamas 87 kitchen: parrillada, carne asada tacos, fajitas, empanadas, quesadillas and catering trays. 885 Hempstead Tpke, Franklin Square."
);

// The newest batch, sent by the restaurant on 2026-12-01. Row by row, the owner's
// photos with burned-in captions are spread out so they never sit side by side.
// The first photo is the large lead tile.
const LATEST_PHOTOS = [
  { src: "/assets/food/gallery/picada-platter.webp", alt: "Picada platter of fried pork, grilled steak, chicken, ribs and yuca over tostones" },
  { src: "/assets/food/gallery/grilled-steak-board-avocado.webp", alt: "Sliced grilled steak on a board with sweet plantains, avocado, an arepa and pickled onions" },
  { src: "/assets/food/gallery/lomo-saltado.webp", alt: "Lomo saltado with red onion and tomato over fries, served with white rice" },
  { src: "/assets/food/gallery/grilled-octopus.webp", alt: "Grilled octopus with mango salsa, pico de gallo and pickled red onions" },
  { src: "/assets/food/gallery/parrillada-board.webp", alt: "Parrillada board of grilled steak, chicken, chorizo, arepas and yuca with rice and red beans" },
  { src: "/assets/food/gallery/mar-y-tierra-taco-salad.webp", alt: "Two Mar y Tierra taco salads with grilled steak and shrimp in crispy tortilla bowls" },
  { src: "/assets/food/gallery/sliders.webp", alt: "Three cheeseburger sliders with grilled onions and a dipping sauce" },
  { src: "/assets/food/gallery/chicharron-chorizo-plate.webp", alt: "Chicharrón and chorizo with a green salad and a lime wedge" },
  { src: "/assets/food/gallery/birria-tacos.webp", alt: "Birria tacos topped with cilantro, with a cup of consommé" },
  { src: "/assets/food/gallery/empanada-flauta-platters.webp", alt: "Two empanada platters and a flauta platter with salsa, guacamole and pico de gallo" },
  { src: "/assets/food/gallery/mexican-tacos.webp", alt: "Mexican tacos on corn tortillas with avocado, pico de gallo and lime" },
  { src: "/assets/food/gallery/grilled-steak-board-maduros.webp", alt: "Grilled steak on a slate board with white rice, sweet plantains, salad and sauce" },
  { src: "/assets/food/gallery/grilled-chicken-breast-plate.webp", alt: "Grilled chicken breast with white rice, a roasted potato and salad" },
  { src: "/assets/food/gallery/quesadilla-sour-cream-salsa.webp", alt: "Quesadilla filled with grilled meat, peppers and onions, with sour cream and red salsa" },
  { src: "/assets/food/gallery/shredded-beef-quesadilla.webp", alt: "Quesadilla with shredded beef and melted cheese, with crema and pico de gallo" },
  { src: "/assets/food/gallery/steak-ranchero-chicken-milanesa.webp", alt: "Steak ranchero and chicken milanesa plates with green rice, black beans, guacamole and pico de gallo" },
  { src: "/assets/food/gallery/parrillada-to-go-tray.webp", alt: "Parrillada to-go tray with steak, chorizo, chicken, arepas, yuca, rice and salad" },
  { src: "/assets/food/gallery/loaded-nachos.webp", alt: "Loaded nachos with jalapeños, crema, guacamole and pico de gallo" },
  { src: "/assets/food/gallery/fajita-tacos-corn-tortillas.webp", alt: "Fajita tacos on soft corn tortillas with peppers, onions and guacamole" },
  { src: "/assets/food/gallery/birria-tacos-consome.webp", alt: "Two plates of tacos with guacamole and pickled onions, and a bowl of consommé" },
  { src: "/assets/food/gallery/chicken-wings-dips.webp", alt: "Sauced chicken wings with two dipping sauces" },
  { src: "/assets/food/gallery/catering-trays-wings-empanadas.webp", alt: "Catering trays of quesadillas with chips, empanadas and chicken wings" },
  { src: "/assets/food/gallery/pupusas-curtido.webp", alt: "Two pupusas with curtido, salsa and a fruit juice" },
  { src: "/assets/food/gallery/chicharron-lime.webp", alt: "Chicharrón, crispy fried pork belly, with lime wedges" },
  { src: "/assets/food/gallery/empanadas-flautas-table.webp", alt: "Empanada platter and flauta platter with guacamole, pico de gallo and salsa" },
];

const KITCHEN_PHOTOS = [
  { src: "/assets/food/gallery/chicken-fajita.jpg", alt: "Grilled chicken fajita with rice, beans and pico de gallo", width: 1200, height: 801 },
  { src: "/assets/food/gallery/carne-asada.jpg", alt: "Grilled carne asada with green salsa and pico de gallo", width: 1200, height: 1799 },
  { src: "/assets/food/gallery/loaded-tacos.jpg", alt: "Loaded taco and shrimp taco with salsa, guacamole and corn", width: 1200, height: 801 },
  { src: "/assets/food/gallery/salsa-trio.jpg", alt: "Fresh guacamole, pico de gallo and mango salsa", width: 1200, height: 801 },
  { src: "/assets/food/gallery/burrito.jpg", alt: "Burrito halves with queso dip and shredded cheese", width: 1200, height: 1800 },
  { src: "/assets/food/gallery/quesadilla.jpg", alt: "Cheese quesadilla with sour cream and avocado", width: 1200, height: 801 },
  { src: "/assets/food/gallery/maduros.jpg", alt: "Sweet plantains (maduros) drizzled with crema", width: 1200, height: 801 },
  { src: "/assets/food/gallery/taco-salad.jpg", alt: "Taco salad bowl with guacamole, corn and black beans", width: 1200, height: 801 },
  { src: "/assets/food/gallery/sides.jpg", alt: "Rice, beans and sides in white bowls", width: 1200, height: 800 },
  { src: "/assets/food/gallery/steak-shrimp-combo.jpg", alt: "Steak and shrimp in a savory house sauce", width: 1200, height: 1799 },
  { src: "/assets/food/gallery/steak-shrimp-cobb-salad.jpg", alt: "Steak and shrimp salad bowl with pico de gallo and cucumber", width: 768, height: 1024 },
  { src: "/assets/food/gallery/carne-asada-bowl.jpg", alt: "Carne asada bowl with rice, cheese and pico de gallo", width: 768, height: 1024 },
  { src: "/assets/food/gallery/chicken-quesadillas-tray.jpg", alt: "Tray of grilled chicken quesadillas", width: 1024, height: 768 },
  { src: "/assets/food/gallery/empanadas-guacamole.jpg", alt: "Fried empanadas served with guacamole", width: 768, height: 1024 },
  { src: "/assets/food/gallery/empanadas-plate.jpg", alt: "Empanadas with house salsas", width: 473, height: 450 },
  { src: "/assets/food/gallery/desayuno-tipico.jpg", alt: "Traditional Latin breakfast plate with eggs, plantains, avocado and rice", width: 678, height: 452 },
  { src: "/assets/food/gallery/shrimp-tostada-bowl.jpg", alt: "Crispy tostada bowl topped with chorizo, guacamole and pico de gallo", width: 1200, height: 1600 },
  { src: "/assets/food/gallery/chicken-enchiladas-plate.jpg", alt: "Chicken enchiladas plate with rice, beans and salsa verde", width: 768, height: 1024 },
  { src: "/assets/food/gallery/queso-fundido-stack.jpg", alt: "Stack of melted-cheese quesadillas on a clay plate", width: 1024, height: 680 },
  { src: "/assets/food/gallery/chorizo-tacos-plate.jpg", alt: "Chorizo tacos topped with guacamole and pico de gallo", width: 768, height: 1024 },
  { src: "/assets/food/gallery/catering-tray-parrillada.jpg", alt: "Catering tray of grilled parrillada with plantains and potatoes", width: 576, height: 1024 },
  { src: "/assets/food/gallery/steak-quesadillas-plate.jpg", alt: "Grilled steak quesadillas with pico de gallo, sour cream and salsa", width: 768, height: 1024 },
  { src: "/assets/food/gallery/carne-tacos-guacamole.jpg", alt: "Carne asada street tacos topped with guacamole", width: 768, height: 1024 },
  { src: "/assets/food/gallery/burrito-on-grill.jpg", alt: "Burrito grilling with char marks", width: 768, height: 1024 },
  { src: "/assets/food/gallery/family-style-spread.jpg", alt: "Family-style table spread of parrillada, rice, salad and empanadas", width: 768, height: 1024 },
  { src: "/assets/food/gallery/margaritas-chips.jpg", alt: "Margaritas and tortilla chips with salsa at the table", width: 768, height: 1024 },
  { src: "/assets/food/gallery/guest-parrillada-toast.jpg", alt: "A guest enjoying a parrillada platter and a cold beer", width: 768, height: 1024 },
];

const KITCHEN_CLIPS = [
  { src: "/assets/video/picada-steak-board.mp4", poster: "/assets/video/picada-steak-board.jpg", width: 464, height: 848, label: "Picada and a steak board" },
  { src: "/assets/video/flan-caramel.mp4", poster: "/assets/video/flan-caramel.jpg", width: 352, height: 640, label: "Caramel poured over flan" },
  { src: "/assets/video/steak-board-grilled-potatoes.mp4", poster: "/assets/video/steak-board-grilled-potatoes.jpg", width: 464, height: 848, label: "Steak board with grilled potatoes" },
  { src: "/assets/video/tacos-empanadas-tostones.mp4", poster: "/assets/video/tacos-empanadas-tostones.jpg", width: 464, height: 848, label: "Tacos, empanadas and tostones" },
  { src: "/assets/video/wings-calamari-octopus.mp4", poster: "/assets/video/wings-calamari-octopus.jpg", width: 464, height: 848, label: "Wings, calamari and octopus" },
  { src: "/assets/video/steak-nachos-to-go.mp4", poster: "/assets/video/steak-nachos-to-go.jpg", width: 464, height: 848, label: "Steak nachos packed to go" },
  { src: "/assets/video/flautas-guacamole-pico.mp4", poster: "/assets/video/flautas-guacamole-pico.jpg", width: 464, height: 848, label: "Flautas with guacamole and pico" },
  { src: "/assets/video/octopus-pot.mp4", poster: "/assets/video/octopus-pot.jpg", width: 464, height: 848, label: "Octopus in the pot" },
  { src: "/assets/video/catering-trays-fajitas-shrimp.mp4", poster: "/assets/video/catering-trays-fajitas-shrimp.jpg", width: 464, height: 848, label: "Catering trays: fajitas and shrimp" },
  { src: "/assets/video/birria-pot.mp4", poster: "/assets/video/birria-pot.jpg", width: 464, height: 848, label: "Birria out of the pot" },
  { src: "/assets/video/grilled-chicken-plates.mp4", poster: "/assets/video/grilled-chicken-plates.jpg", width: 464, height: 848, label: "Grilled chicken plates" },
  { src: "/assets/video/open-flame-grill.mp4", poster: "/assets/video/open-flame-grill.jpg", width: 464, height: 848, label: "Steak and chicken over the flame" },
  { src: "/assets/video/empanada-flauta-table.mp4", poster: "/assets/video/empanada-flauta-table.jpg", width: 464, height: 848, label: "Empanada and flauta platters" },
];

const KITCHEN_VIDEOS = [
  {
    src: "/assets/video/catering-tacos-pico.mp4",
    poster: "/assets/video/catering-tacos-pico.jpg",
    width: 1024,
    height: 576,
    label: "Fresh tacos, tray-ready",
  },
  {
    src: "/assets/video/catering-saucy-wings.mp4",
    poster: "/assets/video/catering-saucy-wings.jpg",
    width: 1024,
    height: 576,
    label: "Off the grill",
  },
  {
    src: "/assets/video/catering-shrimp-tacos.mp4",
    poster: "/assets/video/catering-shrimp-tacos.jpg",
    width: 576,
    height: 1024,
    label: "Shrimp tacos, plated for pickup",
  },
  {
    src: "/assets/video/catering-yellow-rice.mp4",
    poster: "/assets/video/catering-yellow-rice.jpg",
    width: 576,
    height: 1024,
    label: "A full tray, ready to go",
  },
  {
    src: "/assets/video/catering-flame-grill.mp4",
    poster: "/assets/video/catering-flame-grill.jpg",
    width: 1024,
    height: 576,
    label: "Straight off the open flame",
  },
  {
    src: "/assets/video/catering-parrillada-tray.mp4",
    poster: "/assets/video/catering-parrillada-tray.jpg",
    width: 1024,
    height: 576,
    label: "Parrillada tray, fresh off the grill",
  },
  {
    src: "/assets/video/catering-cheese-griddle.mp4",
    poster: "/assets/video/catering-cheese-griddle.jpg",
    width: 1024,
    height: 576,
    label: "Cheese quesadilla on the griddle",
  },
  {
    src: "/assets/video/catering-empanadas-frying.mp4",
    poster: "/assets/video/catering-empanadas-frying.jpg",
    width: 1024,
    height: 576,
    label: "Empanadas frying to order",
  },
  {
    src: "/assets/video/catering-empanadas-plate.mp4",
    poster: "/assets/video/catering-empanadas-plate.jpg",
    width: 1024,
    height: 576,
    label: "Empanadas plated with guacamole",
  },
  {
    src: "/assets/video/catering-steak-plantains.mp4",
    poster: "/assets/video/catering-steak-plantains.jpg",
    width: 1024,
    height: 576,
    label: "Steak and plantains, tray-ready",
  },
  {
    src: "/assets/video/catering-fajita-toss.mp4",
    poster: "/assets/video/catering-fajita-toss.jpg",
    width: 576,
    height: 1032,
    label: "Chicken fajita, tossed and sizzling",
  },
  {
    src: "/assets/video/catering-chicken-plate.mp4",
    poster: "/assets/video/catering-chicken-plate.jpg",
    width: 576,
    height: 1024,
    label: "Grilled chicken plate, ready to serve",
  },
];

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Follow the Fire"
        title="Gallery"
        description="A look at life around the grill: real plates, fresh from the kitchen. Our social feeds are just getting started."
      />

      {/* From the Kitchen */}
      <section className="relative bg-ink pb-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className="section-heading text-xl md:text-2xl">From the Kitchen</h2>
          {/* The new batch is a row-ordered grid so it reads newest first from the
              top left. The lead tile spans 2x2, which makes 28 cells: full rows at
              both 2 and 4 columns. On phones it moves to the end of the batch, so
              the first image on screen stays a half-width tile and LCP stays fast. */}
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {LATEST_PHOTOS.map((photo, i) => (
              <div
                key={photo.src}
                className={`relative aspect-[3/4] overflow-hidden rounded-sm border border-line ${i === 0 ? "order-last col-span-2 row-span-2 md:order-none md:aspect-auto" : ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes={i === 0 ? "(max-width: 767px) 100vw, 50vw" : "(max-width: 767px) 50vw, 25vw"}
                  // Tiles 1 and 2 open the first row at every width (the lead drops to the end on phones).
                  priority={i === 1 || i === 2}
                />
              </div>
            ))}
          </div>
          <div className="mt-4 columns-2 gap-4 sm:columns-3 md:columns-4">
            {KITCHEN_PHOTOS.map((photo) => (
              <div
                key={photo.src}
                className="mb-4 break-inside-avoid overflow-hidden rounded-sm border border-line"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="h-auto w-full"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kitchen clips */}
      <section className="relative bg-ink pb-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 id="kitchen-clips" className="section-heading text-xl md:text-2xl">Kitchen Clips</h2>
          <div
            role="region"
            aria-labelledby="kitchen-clips"
            tabIndex={0}
            data-poster-group
            className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto"
          >
            {KITCHEN_CLIPS.map((video) => (
              <div key={video.src} className="w-36 shrink-0 snap-start sm:w-44">
                <GalleryVideo {...video} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering in motion */}
      <section className="relative bg-ink pb-24">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <h2 className="section-heading text-xl md:text-2xl">Catering in Motion</h2>
          <div className="mt-8 columns-2 gap-4 md:columns-4">
            {KITCHEN_VIDEOS.map((video) => (
              <GalleryVideo key={video.src} {...video} />
            ))}
          </div>
        </div>
      </section>

      {/* Facebook */}
      <section className="relative bg-ink pb-28">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="rounded-sm border border-line bg-charcoal/50 p-10 text-center">
            <h2 className="font-display text-2xl text-cream">
              Events &amp; Announcements
            </h2>
            <p className="mx-auto mt-3 max-w-md font-sans text-sm leading-relaxed text-parchment">
              Community updates, specials, and events will be shared on our
              Facebook page as they happen.
            </p>
            <a
              href={getSocialUrl("facebook")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-gold/40 px-6 py-3 font-sans text-xs uppercase tracking-[0.25em] text-gold-bright transition-colors hover:border-gold hover:bg-gold/10"
            >
              Follow on Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
