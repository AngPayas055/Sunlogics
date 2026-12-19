"use client";
import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Plus,
  Sun,
  Moon,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Headphones,
  Wrench,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Calculator, Quote, services } from "./Forms";
const Model = dynamic(() => import("./Model"), { ssr: false });
const links = ["How it works", "Solutions", "Savings", "Projects", "About"];
function Switch({ night, toggle }: { night: boolean; toggle: () => void }) {
  return (
    <button
      className="switch"
      aria-label="Night mode"
      aria-pressed={night}
      onClick={toggle}
    >
      <span>
        <Sun size={17} /> Day
      </span>
      <span>
        <Moon size={17} /> Night
      </span>
    </button>
  );
}
function Header() {
  const [active, set] = useState("");
  useEffect(() => {
    const track = () => {
      const current = Array.from(document.querySelectorAll("main > [id]"))
        .filter((el) => el.getBoundingClientRect().top <= 120)
        .pop();
      set(scrollY < 40 ? "" : current?.id || "trust");
    };
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && document.querySelector("nav.open")) {
        menu(false);
        document.getElementById("menu")?.focus();
      }
    };
    track();
    window.addEventListener("scroll", track);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("keydown", close);
    };
  }, []);
  const [open, menu] = useState(false);
  return (
    <header
      className={active || open ? "solid" : ""}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) menu(false);
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) menu(false);
      }}
    >
      <a className="logo" href="#top">
        <svg width="44" height="44" viewBox="-24 -24 48 48" aria-hidden>
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + i * 20 + ")"}
              d="M0 -11L4 -22"
              stroke="#ffdb35"
              strokeWidth="3.6"
            />
          ))}
        </svg>
        Sunlogics
      </a>
      <nav id="navigation" className={open ? "open" : ""}>
        {links.map((l) => (
          <a
            aria-current={
              active === l.split(" ")[0].toLowerCase() ? "location" : undefined
            }
            key={l}
            onClick={() => menu(false)}
            href={"#" + l.split(" ")[0].toLowerCase()}
          >
            {l}
          </a>
        ))}
      </nav>
      <a href="#quote" className="cta">
        Get a Free Quote <ArrowUpRight />
      </a>
      <button
        className="lg:hidden"
        id="menu"
        aria-controls="navigation"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => menu(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Hero() {
  const [night, set] = useState(false),
    [tip, show] = useState(-1);
  return (
    <div className={"hero " + (night ? "night" : "")}>
      <div className="photo" />
      <div className="copy">
        <small>
          <i /> Brisbane, Australia
        </small>
        <h1>
          Power Your
          <br />
          Home. Empower
          <br />
          Your <em>Future.</em>
        </h1>
        <p>
          Smarter solar, battery storage and electrical solutions for homes and
          businesses across Brisbane.
        </p>
        <div className="flex gap-3 flex-wrap">
          <a className="cta" href="#quote">
            Get a Free Quote <ArrowUpRight />
          </a>
          <a className="cta glass" href="#solutions">
            Explore Solar Solutions <ArrowDown />
          </a>
        </div>
      </div>
      {["Rooftop solar", "Home battery", "EV charging"].map((name, i) => (
        <button
          aria-label={name}
          aria-expanded={tip === i}
          key={name}
          className={"pin pin" + i}
          onClick={() => show(tip === i ? -1 : i)}
        >
          {tip === i ? <X /> : <Plus />}
          {tip === i && (
            <b>
              {name}
              <br />
              {
                (night
                  ? [
                      "Generation paused",
                      "Supplying the home",
                      "Schedule overnight charging",
                    ]
                  : [
                      "Converting sunlight",
                      "Storing surplus power",
                      "Charge with solar",
                    ])[i]
              }
            </b>
          )}
        </button>
      ))}
      <div className="bottom">
        <a href="#how" className="flex items-center gap-3">
          <ArrowDown className="rounded-full border p-2" size={39} />
          Scroll to explore
        </a>
        <Switch night={night} toggle={() => set(!night)} />
      </div>
    </div>
  );
}
const stages = [
  "A solar-powered home",
  "Sunlight hits the roof",
  "From light to current",
  "Inside the inverter",
  "Save the surplus",
  "Power after sunset",
];
function Tour() {
  const ref = useRef<HTMLDivElement>(null),
    progress = useRef(0);
  const [stage, set] = useState(0),
    [override, change] = useState<boolean | null>(null),
    [ready, mark] = useState(false);
  const reduce = useReducedMotion();
  const [near, load] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          document.createElement("canvas").getContext("webgl2")
        ) {
          load(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px" },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let disposed = false,
      cleanup = () => {};
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const trigger = ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (t) => {
            progress.current = t.progress;
            set(Math.round(t.progress * 5));
          },
        });
        cleanup = () => trigger.kill();
      },
    );
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const night = override ?? stage === 5;
  return (
    <div ref={ref} id="how">
      <div className="tour dark split">
        <div>
          <small>How it works / 0{stage + 1}</small>
          <h2>{night ? stages[5] : stages[Math.min(stage, 4)]}</h2>
          <p className="mb-6">
            {night
              ? "After sunset the battery supplies the home through the hybrid inverter. The grid covers any shortfall. EV charging is paused."
              : [
                  "Solar power runs appliances and charges the EV and battery. The remaining surplus flows to the grid.",
                  "A roof array collects sunlight. Orientation and shade affect how much light reaches each panel.",
                  "Solar cells convert light into direct current (DC). Follow the pulse down to the inverter.",
                  "The hybrid inverter converts DC to AC for appliances, the EV charger and grid export.",
                  "Once the home’s demand is covered, excess solar energy charges the battery for tonight.",
                ][Math.min(stage, 4)]}
          </p>
          <Switch night={night} toggle={() => change(!night)} />
        </div>
        <div className="visual">
          <div className="scene">
            {!ready && (
              <img
                loading="lazy"
                src={night ? "/night.webp" : "/day.webp"}
                alt="Solar cutaway with rooftop panels, battery, hybrid inverter, appliances, EV and grid pole"
              />
            )}
            {near && (
              <Model
                progress={progress}
                night={night}
                reduce={!!reduce}
                mark={mark}
              />
            )}
          </div>
          <div className="legend">
            {(night
              ? [
                  "Solar off",
                  "Battery -1.2",
                  "Home 1.6",
                  "EV idle",
                  "Grid in 0.4",
                ]
              : [
                  "Solar 6.0",
                  "Battery +1.5",
                  "Home 1.0",
                  "EV 3.0",
                  "Grid out 0.5",
                ]
            ).map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <div className="text-center text-xs opacity-75 mt-2">
            Example power flows in kW · losses omitted
          </div>
        </div>
      </div>
    </div>
  );
}
function Gallery({
  projects = false,
  selected = 0,
  choose = () => {},
  enquire = () => {},
}: {
  projects?: boolean;
  selected?: number;
  choose?: (i: number) => void;
  enquire?: () => void;
}) {
  const [slide, move] = useState(0),
    index = projects ? slide : selected,
    set = projects ? move : choose,
    count = projects ? 3 : 4;
  return (
    <section id={projects ? "projects" : "solutions"} className="split">
      <div>
        <small>{projects ? "Project concepts" : "Our solutions"}</small>
        <h2>{projects ? "Installation gallery" : "Solar & electrical"}</h2>
        {services.slice(0, count).map((name, i) => (
          <button
            key={name}
            aria-pressed={index === i}
            className="row"
            onClick={() => set(i)}
          >
            {name}
            <ArrowUpRight />
          </button>
        ))}
        <p className="mt-6">
          {projects
            ? "Original concept images. These are not completed Sunlogics installations."
            : [
                "Size your array around roof orientation, shade and the hours you use most power. Shift laundry or hot water to sunny hours to buy less from the grid.",
                "Match rooftop generation to business hours. Review interval data to see how much of your lighting, cooling and equipment load solar could cover.",
                "Store surplus daytime generation for cooking and lighting after sunset. Compare usable capacity with evening demand before investing in storage.",
                "Plan wiring and switchboard upgrades alongside solar or EV charging. Electrical testing and repairs can help keep existing equipment running safely.",
              ][index]}
        </p>
        {!projects && (
          <a className="cta mt-5 w-fit" href="#quote" onClick={enquire}>
            Enquire about {services[index]} <ArrowUpRight />
          </a>
        )}
      </div>
      <div className="relative">
        <motion.img
          key={index}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: 1 }}
          loading="lazy"
          className="rounded-3xl w-full aspect-[5/4] object-cover"
          src={"/" + index + ".webp"}
          alt={services[index] + " concept"}
        />
        <div className="absolute flex gap-2 bottom-5 right-5">
          {[ArrowLeft, ArrowRight].map((Icon, i) => (
            <button
              key={i}
              className="dark p-3 rounded-full"
              aria-label={i ? "Next" : "Previous"}
              onClick={() => set((index + count + i * 2 - 1) % count)}
            >
              <Icon />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  const [service, select] = useState(0),
    [request, send] = useState({ index: 0 });
  return (
    <main id="top">
      <Header />
      <Hero />
      <section className="trust" id="trust">
        {[Wrench, MapPin, Headphones].map((Icon, i) => (
          <div key={i}>
            <Icon />
            <div>
              <strong>
                {
                  [
                    "In-house installation",
                    "Brisbane expertise",
                    "After-sales support",
                  ][i]
                }
              </strong>
              <p>
                {
                  [
                    "Sunlogics employs its own installers.",
                    "Local solar design for homes and businesses.",
                    "Ongoing maintenance and repairs.",
                  ][i]
                }
              </p>
            </div>
          </div>
        ))}
      </section>
      <Tour />
      <Gallery
        selected={service}
        choose={select}
        enquire={() => send({ index: service })}
      />
      <Calculator />
      <Gallery projects />
      <section id="about" className="split">
        <div>
          <small>About Sunlogics</small>
          <h2>
            Brisbane roots.
            <br />
            Electrical expertise.
          </h2>
        </div>
        <div>
          <p>
            Founded by an electrical tradesperson, Sunlogics brings solar
            installation and electrical work together under one roof.
          </p>
          <p className="my-5">
            The company describes an in-house team of electricians and
            apprentices, with dedicated after-sales support for homes and
            businesses.
          </p>
          <a className="underline" href="https://sunlogics.com.au/">
            Visit the official Sunlogics website ↗
          </a>
        </div>
      </section>
      <Quote request={request} />
      <footer className="dark">
        <div className="grid gap-8 sm:grid-cols-3">
          <a href="#top" className="logo self-start">
            Sunlogics ↑
          </a>
          <div>
            <small>Explore</small>
            {links.map((l) => (
              <a key={l} href={"#" + l.split(" ")[0].toLowerCase()}>
                {l}
              </a>
            ))}
          </div>
          <div>
            <small>Services</small>
            {services.map((s, i) => (
              <a key={s} onClick={() => select(i)} href="#solutions">
                {s}
              </a>
            ))}
          </div>
        </div>
        <hr className="my-8 opacity-30" />
        Independent, unofficial redesign concept · No affiliation with Sunlogics
        Solar & Electrical
      </footer>
    </main>
  );
}


