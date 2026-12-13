import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Menu, X, Leaf, Hand, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

import logoMain from "@assets/logo_main_transparent_1778284042715.png";
import img1 from "@assets/planter_box_1__1777597075753_1778284042711.png";
import img2 from "@assets/planter_box_2__1777597075754_1778284042711.png";
import img3 from "@assets/planter_box_3_1777597075754_1778284042710.png";
import img4 from "@assets/planter_box_4_1777597075755_1778284042710.png";
import img5 from "@assets/planter_box_5_1777597075755_1778284042709.png";
import imgHero from "@assets/hero_planter_box_1777609845681_1778284042715.png";
import ow1 from "@assets/our_work_1_1777611124161_1778284042714.png";
import ow2 from "@assets/our_work_2_1777611124162_1778284042714.png";
import ow3 from "@assets/our_work_3_1777611124163_1778284042713.png";
import ow4 from "@assets/our_work_4_1777611124164_1778284042713.png";
import ow5 from "@assets/our_work_5_1777611124164_1778284042713.png";
import ow6 from "@assets/our_work_6_1777611124165_1778284042712.png";
import ow7 from "@assets/our_work_7_1778284042712.jpeg";
import ow8 from "@assets/our_work_8_1778284042712.jpeg";
import hm1 from "@assets/work_images/WhatsApp Image 2026-05-05 at 5.54.37 PM (7).jpeg";
import hm2 from "@assets/WhatsApp_Image_2026-05-04_at_3.37.04_PM_(1)_1777871410777_1778284042708.jpeg";

const WHATSAPP_NUMBER = "64223884470";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

const newWork = [
  { src: "/black-wooden-planter-boxes-set-of-three.jpg", name: "Black Wooden Planter Boxes (Set of 3)", price: "$150 NZD", alt: "Set of three handmade black-stained wooden planter boxes in different sizes" },
  { src: "/raised-wooden-planter-box-black-legs.jpg", name: "Raised Wooden Planter Box with Black Legs", price: "$30 NZD", alt: "Handmade raised wooden planter box in natural pine on black angled legs" },
  { src: "/5-step-plant-stand.jpg", name: "5-Step Plant Stand", price: "$90 NZD", alt: "Handmade black wooden 5-step plant stand with an X-shaped frame" },
  { src: "/tiered-plant-stand-wood-slice-tops.jpg", name: "Tiered Plant Stand with Wood Slice Tops", price: "$50 NZD", alt: "Handmade tiered wooden plant stand with round wood-slice tops and black posts" },
  { src: "/black-a-frame-ladder-plant-stand.jpg", name: "Black A-Frame Ladder Plant Stand", price: "$120 NZD", alt: "Handmade black wooden A-frame ladder plant stand with five shelves" },
  { src: "/zigzag-wall-shelf-black-four-tier.jpg", name: "Zigzag Wall Shelf, Black Four-Tier (Pair)", price: "$70 NZD", alt: "Pair of handmade black zigzag wall shelves with four staggered levels" },
  { src: "/zigzag-wall-shelf-black-three-tier.jpg", name: "Zigzag Wall Shelf, Black Three-Tier", price: "$25 NZD", alt: "Handmade black three-tier zigzag wall shelf" },
  { src: "/natural-wood-multi-tier-wall-shelf.jpg", name: "Natural Wood Multi-Tier Wall Shelf", price: "$60 NZD", alt: "Handmade natural wood multi-tier wall shelf" },
  { src: "/black-frame-wall-shelf-with-hook.jpg", name: "Black Frame Wall Shelf with Hook", price: "$40 NZD", alt: "Handmade black wooden frame wall shelf with a hook" },
  { src: "/tall-black-frame-wall-shelf.jpg", name: "Tall Black Frame Wall Shelf", price: "$40 NZD", alt: "Handmade tall black wooden frame wall shelf" },
  { src: "/white-interlocking-cube-wall-shelf.jpg", name: "White Interlocking Cube Wall Shelf", price: "$50 NZD", alt: "Handmade white interlocking cube wall shelf" },
  { src: "/black-interlocking-cube-wall-shelf.jpg", name: "Black Interlocking Cube Wall Shelf", price: "$80 NZD", alt: "Handmade black interlocking cube wall shelf" },
  { src: "/handmade-3-cube-interlocking-wall-shelf.jpg", name: "Handmade 3-Cube Interlocking Wall Shelf", price: "$50 NZD", alt: "Handmade natural wood 3-cube interlocking wall shelf" },
  { src: "/hexagon-interlock-wall-shelf.jpg", name: "Hexagon Interlock Wall Shelf (Pair)", price: "$60 NZD", alt: "Pair of handmade black hexagon wall shelves with interlocking dividers" },
  { src: "/hexagon-wall-shelf-5-pieces.jpg", name: "Hexagon Wall Shelf, 5 Pieces", price: "$100 NZD", alt: "Set of five handmade black hexagon wall shelves" },
  { src: "/3d-book-shelf.jpg", name: "3D Book Shelf", price: "$140 NZD", alt: "Handmade tree-style 3D bookshelf in a dark wood finish" },
    { src: "/black-staggered-wall-shelf-four-level.jpg", name: "Black Staggered Wall Shelf, Four-Level", price: "$40 NZD", alt: "Handmade black staggered wall shelf with four offset shelves" },
  { src: "/black-raised-planter-box-chunky-legs.jpg", name: "Black Raised Planter Box with Chunky Legs", price: "$25 NZD", alt: "Handmade black raised planter box with thick corner legs and a natural wood interior" },
  { src: "/long-black-planter-box-with-divider.jpg", name: "Long Black Planter Box with Divider", price: "$210 NZD", alt: "Handmade long black planter box with a centre divider and corner posts" },
  { src: "/black-raised-planter-box-tall-legs.jpg", name: "Black Raised Planter Box with Tall Legs", price: "$90 NZD", alt: "Handmade tall black planter box on four tall legs" },
  { src: "/black-three-level-post-shelf.jpg", name: "Black Three-Level Post Shelf", price: "$30 NZD", alt: "Handmade black wall shelf with three levels joined by vertical posts" },
  { src: "/black-diagonal-step-wall-shelf.jpg", name: "Black Diagonal Step Wall Shelf", price: "$30 NZD", alt: "Handmade black wall shelf with three steps on a diagonal spine" },
  { src: "/black-diamond-wall-shelf.jpg", name: "Black Diamond Wall Shelf", price: "$70 NZD", alt: "Handmade black diamond-shaped wall shelf with four compartments" },
  { src: "/natural-wood-tall-three-box-plant-shelf.jpg", name: "Natural Wood Tall Three-Box Plant Shelf", price: "$60 NZD", alt: "Handmade tall natural wood plant shelf made of three stacked open boxes" },
  { src: "/natural-wood-four-level-plant-stand.jpg", name: "Natural Wood Four-Level Plant Stand", price: "$70 NZD", alt: "Handmade natural wood plant stand with four square platforms at different heights" },
  { src: "/long-timber-raised-garden-bed.jpg", name: "Long Timber Raised Garden Bed", price: "", alt: "Handmade long timber raised garden bed with young plants" },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const vismeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = vismeRef.current;
    if (!container) return;

    const vismeDiv = document.createElement("div");
    vismeDiv.className = "visme_d";
    vismeDiv.setAttribute("data-title", "Client Contact Form");
    vismeDiv.setAttribute("data-url", "4k9jxedz-client-contact-form");
    vismeDiv.setAttribute("data-domain", "forms");
    vismeDiv.setAttribute("data-full-page", "false");
    vismeDiv.setAttribute("data-min-height", "500px");
    vismeDiv.setAttribute("data-form-id", "177429");
    vismeDiv.style.width = "100%";
    vismeDiv.style.minHeight = "500px";
    container.appendChild(vismeDiv);

    const scriptId = "visme-forms-script";
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.id = scriptId;
    script.src = "https://static-bundles.visme.co/forms/vismeforms-embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, []);

  const products = [
    {
      name: "Wall-Mounted Tiered Planter",
      description: "Perfect for herbs and succulents. Space-saving wall design with three tiers.",
      price: "$200 NZD",
      image: img1,
    },
    {
      name: "Vertical Garden Tower",
      description: "Multi-level outdoor planter tower for bold vertical gardens.",
      price: "$250 NZD",
      image: img2,
    },
    {
      name: "Raised Bed Collection",
      description: "LED-lit raised beds that transform your garden after dark.",
      price: "$350 NZD",
      image: img3,
    },
    {
      name: "Trellis Planter Box",
      description: "Elegant climbing plant support — roses, jasmine, and beyond.",
      price: "$195 NZD",
      image: img4,
    },
    {
      name: "Classic Rustic Planter",
      description: "Timeless design for any porch, deck, or balcony.",
      price: "$150 NZD",
      image: img5,
    },
    {
      name: "Chippendale Planter Box",
      description: "Intricate lattice woodwork with a natural cedar finish.",
      price: "$180 NZD",
      image: imgHero,
    },
  ];

  const navLinkClass = isScrolled
    ? "text-foreground hover:text-accent"
    : "text-white/90 hover:text-[#C68642]";
  const navContactClass = isScrolled
    ? "text-primary hover:text-accent"
    : "text-white hover:text-[#C68642]";
  const mobileIconClass = isScrolled ? "text-foreground" : "text-white";

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">

      {/* ── Sticky Navbar ── */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF6F0]/90 backdrop-blur-md shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="flex items-center">
            <img
              src={logoMain}
              alt="The WOOD Curators"
              className="h-16 w-auto"
            />
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {["about", "products", "services", "why-us", "gallery"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`text-sm uppercase tracking-widest transition-colors duration-300 ${navLinkClass}`}
              >
                {id === "why-us" ? "Why Us" : id === "gallery" ? "Our Work" : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
            <a
              href="#contact"
              className={`text-sm uppercase tracking-widest font-semibold transition-colors duration-300 ${navContactClass}`}
            >
              Contact
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden transition-colors duration-300 ${mobileIconClass}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#FAF6F0] border-b border-border shadow-lg">
            <div className="flex flex-col py-4 px-6 space-y-4">
              {["about", "products", "services", "why-us", "gallery", "contact"].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg text-foreground hover:text-accent transition-colors capitalize"
                >
                  {id === "why-us" ? "Why Us" : id}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ── */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={img5}
            alt="Handcrafted rustic planter box with red dahlias"
            className="w-full h-[115%] object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#3E1F00]/55 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3E1F00]/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg"
          >
            Crafted from Nature.<br />Built to Last.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl text-white/90 mb-8 font-light tracking-wide max-w-2xl mx-auto"
          >
            Premium handcrafted wooden planter boxes and quality handyman services, made with care in New Zealand.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
          >
            {[
              { icon: "🪵", label: "Planter Boxes" },
              { icon: "🔨", label: "Handyman Services" },
            ].map(({ icon, label }) => (
              <span
                key={label}
                className="flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-sm tracking-widest uppercase px-5 py-2 rounded-full"
              >
                <span>{icon}</span>
                {label}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="bg-[#C68642] hover:bg-[#b3753a] text-white rounded-none px-8 py-6 text-sm uppercase tracking-widest transition-all">
              <a href="#products">Shop Now</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-transparent text-white border-white hover:bg-white hover:text-[#3E1F00] rounded-none px-8 py-6 text-sm uppercase tracking-widest transition-all">
              <a href="#about">Our Story</a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full md:w-1/2"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={imgHero}
                  alt="Chippendale handcrafted planter box"
                  className="w-full h-[115%] object-cover object-top"
                />
                <div className="absolute inset-0 border border-primary/20 m-4 pointer-events-none" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              className="w-full md:w-1/2 space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-serif text-primary">Our Story</h2>
              <div className="w-12 h-1 bg-accent" />
              <p className="text-lg leading-relaxed text-foreground/80 pt-4">
                Born in the gardens of New Zealand, every piece we make carries the warmth of the forest it came from.
              </p>
              <p className="text-lg leading-relaxed text-foreground/80">
                We hand-select our timber, cut, sand, and finish every box ourselves — no machines, no shortcuts, just honest craft. Our hands build the homes for your growing plants, ensuring each planter tells a story of dedication and natural beauty.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="py-24 md:py-32 bg-[#F9F5EE]">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Collection</h2>
            <div className="w-12 h-1 bg-accent mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex flex-col"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-black">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[115%] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pt-6 pb-8 flex flex-col flex-grow items-start">
                  <h3 className="text-2xl font-serif text-primary mb-2">{product.name}</h3>
                  <p className="text-foreground/70 mb-6 flex-grow">{product.description}</p>
                  <div className="flex items-center justify-between w-full mt-auto">
                    <span className="text-lg font-semibold tracking-wide text-[#3E1F00]">{product.price}</span>
                    <Button asChild variant="link" className="px-0 text-accent hover:text-primary uppercase tracking-widest text-sm">
                      <a href="#contact">Order Now</a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Services</h2>
            <div className="w-12 h-1 bg-accent mx-auto mb-6" />
            <p className="text-foreground/60 text-base max-w-xl mx-auto">
              From custom planter boxes to practical handyman work — we bring craftsmanship to every job, big or small.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: "🪵",
                title: "Custom Planter Boxes",
                desc: "Handcrafted wooden planter boxes tailored to your space and style. Choose from our range or request a fully custom design — wall-mounted, tiered, classic rustic, and more.",
                items: ["Wall-Mounted Planters", "Vertical Tower Planters", "Classic Rustic Planters", "Chippendale Style Planters", "Custom Sizes & Finishes"],
                delay: 0,
              },
              {
                icon: "🔨",
                title: "Handyman Services",
                desc: "Need something fixed, fitted, or built around the home? We offer reliable handyman work across the Auckland region — no job too small.",
                items: ["Flat-pack Furniture Assembly", "Wardrobe & Storage Installation", "General Carpentry & Repairs", "Door & Window Fittings", "Home Maintenance Tasks"],
                delay: 0.15,
              },
            ].map(({ icon, title, desc, items, delay }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay, ease: "easeOut" }}
                className="bg-[#F9F5EE] p-10 flex flex-col gap-6"
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{icon}</span>
                  <h3 className="text-2xl font-serif text-primary">{title}</h3>
                </div>
                <p className="text-foreground/70 text-base leading-relaxed">{desc}</p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-foreground/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-auto inline-block text-sm uppercase tracking-widest text-accent font-medium border-b border-accent pb-0.5 w-fit hover:text-primary hover:border-primary transition-colors"
                >
                  Get a Quote →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section id="why-us" className="py-24 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-16 text-center">
            {[
              {
                icon: <Hand className="text-accent w-8 h-8" strokeWidth={1.5} />,
                title: "Handcrafted Quality",
                body: "Every joint, every finish, done by hand. We build planters that withstand the test of time and weather.",
                delay: 0,
              },
              {
                icon: <Leaf className="text-accent w-8 h-8" strokeWidth={1.5} />,
                title: "Sustainable NZ Timber",
                body: "Responsibly sourced from New Zealand forests, respecting the land that gives us our materials.",
                delay: 0.2,
              },
              {
                icon: <MessageSquare className="text-accent w-8 h-8" strokeWidth={1.5} />,
                title: "Custom Orders Welcome",
                body: "Tell us your vision. We'll bring it to life with custom dimensions and finishes tailored to your space.",
                delay: 0.4,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: item.delay }}
                className="flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{item.title}</h3>
                <p className="text-white/70 font-light leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-7xl">

          {/* Our Work */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Work</h2>
            <div className="w-12 h-1 bg-accent mx-auto" />
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mb-6">
  {newWork.map((item, i) => (
    <motion.div
      key={item.src}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.1 }}
      className="break-inside-avoid"
    >
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <img src={item.src} alt={item.alt} loading="lazy" className="w-full h-auto object-cover" />
        <div className="px-5 pt-4 flex items-center justify-between gap-4">
          <h3 className="text-lg font-serif text-primary">{item.name}</h3>
          {item.price && <span className="text-base font-semibold text-[#3E1F00] whitespace-nowrap">{item.price}</span> }
        </div>
        <a href="#contact" className="block px-5 pt-1 pb-4 text-xs uppercase tracking-widest text-accent hover:text-primary">
          Enquire to order →
        </a>
      </div>
    </motion.div>
  ))}
</div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {[ow1, ow2, ow3, ow4, ow5, ow6, ow7, ow8].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="break-inside-avoid"
              >
                <div className="overflow-hidden rounded-2xl bg-black">
                  <img
                    src={img}
                    alt={`Our work ${i + 1}`}
                    className="w-full h-auto object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Handyman Work */}
          <div className="text-center mt-24 mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-primary mb-4">Handyman Work</h2>
            <div className="w-12 h-1 bg-accent mx-auto mb-6" />
            <p className="text-foreground/60 text-base max-w-xl mx-auto">
              Beyond planter boxes, we also take on handyman jobs — from installations and fittings to general woodwork around the home.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 gap-6 space-y-6">
            {[hm2].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="break-inside-avoid"
              >
                <div className="overflow-hidden rounded-2xl bg-black">
                  <img
                    src={img}
                    alt={`Handyman work ${i + 1}`}
                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Contact / Order ── */}
      <section id="contact" className="bg-[#F9F5EE]">
        <div
          ref={vismeRef}
          style={{ width: "100%", minHeight: "900px" }}
        />
        <div className="py-10 text-center space-y-2 text-sm uppercase tracking-widest text-primary font-medium bg-[#F9F5EE]">
          <p>hello@thewoodcurators.co.nz</p>
          <p>WhatsApp: 0223884470</p>
          <p>New Zealand</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-primary text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <p className="font-serif text-xl mb-4">The WOOD Curators</p>
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} The WOOD Curators. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ── WhatsApp Floating Button ── */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95"
        style={{ backgroundColor: "#25D366" }}
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="28" height="28" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.002 2.667C8.638 2.667 2.667 8.638 2.667 16c0 2.37.634 4.59 1.74 6.507L2.667 29.333l7.02-1.71A13.267 13.267 0 0016.002 29.333C23.362 29.333 29.333 23.362 29.333 16S23.362 2.667 16.002 2.667zm0 2.4c5.93 0 10.933 5.003 10.933 10.933 0 5.929-5.003 10.933-10.933 10.933a10.9 10.9 0 01-5.407-1.43l-.387-.228-4.167 1.013 1.047-4.056-.248-.4A10.893 10.893 0 015.07 16c0-5.93 5.003-10.933 10.932-10.933zM11.8 10.133c-.213 0-.56.08-.854.4-.293.32-1.12 1.094-1.12 2.667 0 1.573 1.147 3.093 1.307 3.307.16.213 2.24 3.573 5.52 4.853 2.72 1.054 3.28.853 3.867.8.587-.053 1.893-.773 2.16-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.614-.373-.32-.16-1.893-.933-2.187-1.04-.293-.107-.506-.16-.72.16-.213.32-.826 1.04-.986 1.253-.16.213-.32.24-.64.08-.32-.16-1.35-.497-2.573-1.59-.95-.85-1.593-1.9-1.78-2.22-.186-.32-.02-.493.14-.653.146-.144.32-.373.48-.56.16-.186.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.706-1.74-.98-2.387-.266-.627-.533-.52-.72-.52z" />
        </svg>
      </a>
    </div>
  );
}
