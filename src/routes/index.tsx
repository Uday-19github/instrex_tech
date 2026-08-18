import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import heroImage from "@/assets/hero-boardroom.jpg";
import heroSlide2 from "@/assets/bridge-insight-impact.jpg";
import heroSlide3 from "@/assets/insight-handshake.jpg";
import heroSlide4 from "@/assets/about-approach.jpg";
import homeArt from "@/assets/home-insight-growth.png";
<<<<<<< HEAD
import brandLogos from "@/assets/brand-logos.png";
=======
>>>>>>> master
import { Reveal } from "@/components/site/Reveal";
import {
  Kicker,
  MetaTags,
  Section,
  SectionRule,
  ServiceBlock,
  ServiceCatalog,
} from "@/components/site/Layout";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Instrex — Insights to Impact Business Consulting" },
      {
        name: "description",
        content:
          "Insights - Market Research and Analysis. Strategy - Business Growth Blueprint. Execution - Strategy Implementation Facilitation and Funding Support.",
      },
      { property: "og:title", content: "Instrex — Insights to Impact Business Consulting" },
      {
        property: "og:description",
        content:
          "Insights - Market Research and Analysis. Strategy - Business Growth Blueprint. Execution - Strategy Implementation Facilitation and Funding Support.",
      },
    ],
  }),
  component: Home,
});

const heroSlides = [
  { src: heroImage, alt: "Consulting boardroom overlooking a city skyline" },
  { src: heroSlide2, alt: "From market insight to business impact" },
  { src: heroSlide3, alt: "Client partnership and strategic advisory" },
  { src: heroSlide4, alt: "Executive reviewing growth strategy" },
];

const heroPillars = [
  { index: "01", label: "Insights", text: "Market Research & Analysis" },
  { index: "02", label: "Strategy", text: "Business Growth Blueprint" },
  { index: "03", label: "Execution", text: "Implementation & Funding Support" },
];

<<<<<<< HEAD
=======
const clientLogos = [
  "01_algyas_exports.png",
  "02_amway.png",
  "03_airtel.png",
  "04_food_service_india.png",
  "05_ethiek.png",
  "06_chefs_art.png",
  "07_glenzo.png",
  "08_kantar_imrb.png",
  "09_linc_pens.png",
  "10_mc_saatchi.png",
  "11_marico.png",
  "12_mum_and_you.png",
  "13_parachute.png",
  "14_paras_dairy.png",
  "15_peshage.png",
  "16_sanchi.png",
  "17_sunedison.png",
  "18_tata_bluescope_steel.png",
  "19_chatterjee_group.png",
  "20_vipar_auto.png",
];

const clientLogoTrack = [...clientLogos, ...clientLogos];

// (removed eager logo imports to avoid SSR/runtime errors)

>>>>>>> master
function KnowMore({ to }: { to: string }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-3 font-sans text-[0.7rem] tracking-[0.2em] text-gold uppercase"
    >
      Know More
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroSlides.length), 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
<<<<<<< HEAD
    <div ref={ref} className="relative isolate min-h-[100svh] overflow-hidden bg-ink">
=======
    <div ref={ref} className="relative isolate min-h-[85svh] overflow-hidden bg-ink">
>>>>>>> master
      <motion.div style={{ y }} className="absolute inset-0 -z-20 h-[115%] w-full">
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={index}
            src={heroSlides[index]?.src}
            alt={heroSlides[index]?.alt ?? ""}
            width={1920}
            height={1088}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </motion.div>

      {/* Readability overlays — left weight for copy, bottom weight for pillars */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

      <motion.div
        style={{ opacity }}
<<<<<<< HEAD
        className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-4 pt-28 pb-8 text-ink-foreground sm:px-6 sm:pt-32 sm:pb-10 md:pb-12"
      >
        <div className="flex flex-1 items-end py-10 sm:py-14 md:py-20">
          <div className="w-full max-w-3xl">
            <Reveal>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="h-px w-6 shrink-0 bg-gold sm:w-8" />
                <Kicker>Insights to Impact Business Consulting</Kicker>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-5 font-sans text-[0.65rem] font-semibold tracking-[0.22em] text-ink-foreground/55 uppercase sm:mt-7 sm:text-[0.7rem] sm:tracking-[0.28em]">
                Instrex
              </p>
              <h1 className="mt-2 max-w-[12ch] text-[2rem] leading-[1.08] font-normal tracking-[-0.02em] sm:mt-3 sm:text-5xl md:text-[3.75rem] md:leading-[1.02]">
                From Insight to Impact
              </h1>
            </Reveal>

            <Reveal delay={0.14} className="mt-5 max-w-xl sm:mt-7">
              <p className="font-sans text-[0.98rem] leading-[1.7] text-ink-foreground/78 sm:text-[1.05rem] sm:leading-[1.75] md:text-[1.1rem]">
                We turn market insights into growth plans, and plans into results. A business growth
                consulting firm built to deliver measurable outcomes.
=======
        className="relative mx-auto flex min-h-[85svh] w-full max-w-6xl flex-col justify-center px-4 pt-16 pb-8 text-ink-foreground sm:px-6 sm:pt-20 sm:pb-8 md:pb-10"
      >
        <div className="flex flex-1 items-center py-6 sm:py-8 md:py-10">
          <div className="w-full max-w-3xl">
            <Reveal>
              <div className="flex items-center gap-3 sm:gap-4">
                  <span className="h-px w-6 shrink-0 bg-gold sm:w-8" />
                  <p className="kicker text-[0.95rem] font-semibold sm:text-[1.05rem]">from insight to impact</p>
                </div>
            </Reveal>

            {/* Hero title removed as requested */}

            <Reveal delay={0.14} className="mt-5 max-w-xl sm:mt-7">
              <p className="font-sans text-[1.18rem] leading-[1.75] text-ink-foreground/78 sm:text-[1.28rem] sm:leading-[1.8] md:text-[1.4rem]">
                We turn market insights into growth plans, and plans into results.
              </p>
              <p className="mt-3 font-sans text-[1.18rem] leading-[1.75] text-ink-foreground/78 sm:mt-4 sm:text-[1.28rem] sm:leading-[1.8] md:text-[1.3rem] md:mt-4">
                A business growth consulting firm built to deliver measurable outcomes.
>>>>>>> master
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/connect-with-us"
                className="group inline-flex items-center justify-center gap-3 bg-gold px-6 py-3.5 font-sans text-[0.68rem] tracking-[0.18em] text-accent-foreground uppercase transition-all hover:gap-5 sm:justify-start sm:px-7 sm:text-[0.7rem] sm:tracking-[0.2em]"
              >
                Connect with us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-3 border border-ink-foreground/25 px-6 py-3.5 font-sans text-[0.68rem] tracking-[0.18em] text-ink-foreground/85 uppercase transition-colors hover:border-gold hover:text-gold sm:justify-start sm:px-7 sm:text-[0.7rem] sm:tracking-[0.2em]"
              >
                Explore services
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Structured bottom rail */}
        <Reveal delay={0.24} className="border-t border-white/12 pt-5 sm:pt-6">
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
<<<<<<< HEAD
            <div className="grid gap-4 sm:grid-cols-3 sm:gap-0">
              {heroPillars.map((p, i) => (
                <div
                  key={p.label}
                  className={`border-white/10 pb-4 last:pb-0 sm:px-5 sm:pb-0 sm:py-0 ${
                    i === 0 ? "sm:pl-0" : "sm:border-l"
                  } border-b sm:border-b-0`}
                >
                  <p className="font-sans text-[0.62rem] tracking-[0.18em] text-gold uppercase sm:tracking-[0.2em]">
                    {p.index} — {p.label}
                  </p>
                  <p className="mt-1.5 font-sans text-[0.9rem] leading-snug text-ink-foreground/80 sm:mt-2 sm:text-sm">
=======
            <div className="grid gap-6 sm:grid-cols-3 sm:gap-6">
              {heroPillars.map((p) => (
                <div key={p.label} className="rounded-md bg-background/6 p-6">
                  <p className="font-sans text-[0.95rem] tracking-[0.12em] text-gold uppercase">
                    {p.label}
                  </p>
                  <p className="mt-3 font-sans text-[1.05rem] leading-snug text-ink-foreground/85">
>>>>>>> master
                    {p.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="font-sans text-[0.65rem] tracking-[0.18em] text-ink-foreground/45 tabular-nums uppercase">
                {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
              </p>
              <div className="flex items-center gap-2">
                {heroSlides.map((slide, i) => (
                  <button
                    key={slide.alt}
                    type="button"
                    aria-label={`Show banner ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setIndex(i)}
                    className={`h-1 transition-all duration-500 ${
                      i === index ? "w-9 bg-gold" : "w-3 bg-ink-foreground/25 hover:bg-ink-foreground/45"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </motion.div>
    </div>
  );
}

const industries = [
  "FMCG — Foods & Beverages",
  "FMCG — Personal Care & Cosmetics",
  "FMCG — Home Care",
  "Fashion & Lifestyle",
  "Engineering & Technology",
  "Manufacturing",
  "Consumer services",
];

function Home() {
  return (
    <>
      <Hero />

<<<<<<< HEAD
      <Section className="!py-12 sm:!py-14 md:!py-16">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="relative grid items-start gap-8 border-b border-hairline pb-10 sm:gap-10 sm:pb-12 md:grid-cols-12 md:gap-12 md:pb-14 lg:gap-16">
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent" />

            <div className="order-2 space-y-6 pl-4 sm:space-y-8 sm:pl-5 md:order-1 md:col-span-7 md:pl-7">
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="h-px w-6 bg-gold sm:w-8" />
                  <p className="kicker">Overview</p>
                </div>
                <h2 className="max-w-[18ch] text-[1.75rem] leading-[1.15] font-normal tracking-[-0.015em] sm:text-3xl md:text-[2.55rem] md:leading-[1.12]">
                  Research and Growth Plans, Built Together.
                </h2>
                <p className="prose-body max-w-xl sm:text-[1.05rem]">
                  We help FMCG (foods &amp; beverages, personal care, cosmetics, &amp; home care),
                  fashion, engineering &amp; technology, manufacturing, and consumer services
                  companies in India turn market insight into business growth. We connect research
                  with strategy so that decisions are backed by evidence, not guesswork.
                </p>
              </div>

              <div className="grid gap-3 border-t border-hairline pt-5 sm:grid-cols-2 sm:gap-4 sm:pt-6">
                <div className="border border-hairline bg-muted/40 p-4 dark:bg-card/30">
                  <p className="font-sans text-[0.62rem] font-semibold tracking-[0.18em] text-gold uppercase">
                    01 — Integrated
                  </p>
                  <p className="prose-body mt-3 text-[0.92rem] leading-relaxed sm:text-[0.95rem]">
                    Most consulting firms treat research and strategy as separate services. We don’t.
                    Every recommendation is grounded in what we’ve found in the market.
                  </p>
                </div>
                <div className="border border-hairline bg-muted/40 p-4 dark:bg-card/30">
                  <p className="font-sans text-[0.62rem] font-semibold tracking-[0.18em] text-gold uppercase">
                    02 — Through execution
                  </p>
                  <p className="prose-body mt-3 text-[0.92rem] leading-relaxed sm:text-[0.95rem]">
                    We stay involved through execution too. A strategy is only useful if it leaves
                    the slide deck, so we work alongside clients to make sure it does.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-sans text-[0.65rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Sectors we support
                </p>
                <MetaTags
                  items={[
                    "FMCG",
                    "Fashion",
                    "Engineering & Technology",
                    "Manufacturing",
                    "Consumer Services",
                  ]}
                />
                <p className="prose-body max-w-xl text-[0.95rem]">
                  Our team has led businesses and built new ventures across industries. That
                  experience shapes how we advise: practical, specific, and grounded in what actually
                  moves a business forward.
                </p>
              </div>
            </div>

            <div className="order-1 pl-4 sm:pl-5 md:order-2 md:col-span-5 md:pl-0">
              <div className="md:sticky md:top-28">
                <figure className="group relative">
                  <div className="absolute -top-3 -right-3 hidden h-24 w-24 border border-gold/40 lg:block" />
                  <div className="absolute -bottom-3 -left-3 hidden h-24 w-24 border border-hairline lg:block" />
                  <div className="relative overflow-hidden border border-hairline bg-muted">
                    <img
                      src={homeArt}
                      alt="Market signals converging into a bridge that leads to a growing city"
                      loading="lazy"
                      width={1600}
                      height={1200}
                      className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:aspect-[4/5]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-6">
                      <p className="font-sans text-[0.62rem] font-semibold tracking-[0.2em] text-gold uppercase">
                        Insight → Strategy → Impact
                      </p>
                      <p className="mt-2 max-w-[20ch] font-sans text-sm leading-snug text-ink-foreground">
                        Evidence-led growth plans for Indian businesses
                      </p>
                    </div>
                  </div>
                  <figcaption className="mt-4 flex justify-end border-t border-hairline pt-4">
                    <Link
                      to="/about"
                      className="group inline-flex items-center gap-2 font-sans text-[0.65rem] tracking-[0.16em] text-gold uppercase"
                    >
                      About us
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </figcaption>
                </figure>
=======
      <Section className="!py-6 sm:!py-8 md:!py-10">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="relative grid items-center gap-6 md:grid-cols-12">
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:h-[calc(100%-0.5rem)]" />

            <div className="md:col-span-7 pl-3 sm:pl-4">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-gold" />
                  <p className="kicker">Overview</p>
                </div>
                <div>
                  <p className="prose-body max-w-xl sm:text-[1.05rem]">
                    At Instrex, we help FMCG (foods &amp; beverages, personal care, cosmetics, &amp; home care), fashion, engineering &amp; technology, manufacturing, and consumer services companies in India turn market insight into business growth. We connect research with strategy so that decisions are backed by evidence, not guesswork.
                  </p>

                  <p className="prose-body mt-3 max-w-xl sm:text-[1.05rem]">
                    Most consulting firms treat research and strategy as separate services. We don't. Every recommendation we make is grounded in what we've actually found in the market, and every research project we run is designed with a business decision in mind.
                  </p>

                  <p className="prose-body mt-3 max-w-xl sm:text-[1.05rem]">
                    We stay involved through execution too. A strategy is only useful if it leaves the slide deck, so we work alongside our clients to make sure it does.
                  </p>

                  <p className="prose-body mt-3 max-w-xl sm:text-[1.05rem]">
                    Our team has led businesses and built new ventures across industries. That experience shapes how we advise: practical, specific, and grounded in what actually moves a business forward.
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 pl-3 sm:pl-4">
              <div className="relative overflow-hidden border border-hairline bg-muted">
                <img
                  src={homeArt}
                  alt="Market signals converging into a bridge that leads to a growing city"
                  loading="lazy"
                  width={1600}
                  height={1200}
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:aspect-[4/5]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
>>>>>>> master
              </div>
            </div>
          </Reveal>

<<<<<<< HEAD
          <div className="pt-8 sm:pt-10 md:pt-12">
            <Reveal>
              <SectionRule>What sets us apart</SectionRule>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 md:gap-6">
              <ServiceBlock
                index="01"
                title="Research with strategy"
                points={[
                  "Research and strategy treated as one connected practice",
                  "Every recommendation grounded in market evidence",
                  "Every research project designed around a real business decision",
                ]}
              />
              <ServiceBlock
                index="02"
                title="Through to execution"
                points={[
                  "Stay involved after the plan is written",
                  "Help strategy leave the slide deck and reach delivery",
                  "Work alongside clients to keep progress accountable",
                ]}
              />
              <ServiceBlock
                index="03"
                title="Operator experience"
                points={[
                  "Advisors who have led businesses and built ventures",
                  "Practical, specific guidance — not generic templates",
                  "Focused on what actually moves a business forward",
                ]}
              />
            </div>
          </div>
=======
          {/* "What sets us apart" section removed as requested */}
>>>>>>> master
        </div>
      </Section>

      <ServiceCatalog
<<<<<<< HEAD
        offeringsLabel="Services"
        tagsLabel="Practice areas"
        tags={["Insights", "Strategy", "Execution", "Funding Support"]}
        columns={3}
        intro={
          <>
            <p className="prose-body">
              From market research to growth blueprints and hands-on implementation, our work is
              built to move businesses from insight to measurable impact.
            </p>
            <p className="prose-body">
              Each practice is connected — so findings inform strategy, and strategy is set up to
              execute.
            </p>
          </>
        }
      >
        <ServiceBlock
          index="01"
          title="Insights"
          points={[
            "Consumer needs and preference mapping",
            "Brand equity, positioning, and performance analysis",
            "Sales and distribution channel insights",
            "Business and B2B research",
            "Competitor benchmarking and evaluation",
=======
        intro={<></>}
        offeringsLabel="Services"
        columns={3}
        showOverviewKicker={false}
        sectionClassName="!py-4 sm:!py-6 md:!py-6"
      >
        <ServiceBlock
          index="01"
          title={"Insights — Market Research and Analysis"}
          points={[
            <span key="p1">
              Consumer
              <br />
              needs and preference mapping
            </span>,
            <span key="p2">
              Brand
              <br />
              equity, positioning, and performance analysis
            </span>,
            <span key="p3">
              Sales
              <br />
              and distribution channel insights
            </span>,
            <span key="p4">
              Business
              <br />
              and B2B research
            </span>,
            <span key="p5">
              Competitor
              <br />
              benchmarking and evaluation
            </span>,
>>>>>>> master
          ]}
          action={<KnowMore to="/market-research" />}
        >
          <p className="prose-body">Market Research and Analysis</p>
<<<<<<< HEAD
          <MetaTags
            items={["Qualitative", "Quantitative", "AI Tools", "Secondary"]}
          />
=======
          <p className="prose-body">
            <em>Qualitative Research | Quantitative Research | AI Tools-Based Research | Secondary Research</em>
          </p>
>>>>>>> master
        </ServiceBlock>

        <ServiceBlock
          index="02"
<<<<<<< HEAD
          title="Strategy"
          points={[
            "Business modelling and growth blueprint for sustained value creation",
            "Go to market strategy",
            "Mid-term and long-term financial planning",
            "Market and financial feasibility for new ventures",
            "Product, pricing, sales, brand, and communication planning",
=======
          title={"Strategy — Business Growth Blueprint"}
          points={[
            <span key="s1">
              Business
              <br />
              modelling and growth blueprint for sustained value creation
            </span>,
            <span key="s2">
              Go
              <br />
              to market strategy
            </span>,
            <span key="s3">
              Mid-term
              <br />
              and long-term financial planning
            </span>,
            <span key="s4">
              Market
              <br />
              and financial feasibility for new ventures
            </span>,
>>>>>>> master
          ]}
          action={<KnowMore to="/business-strategy" />}
        >
          <p className="prose-body">Business Growth Blueprint</p>
        </ServiceBlock>

        <ServiceBlock
          index="03"
<<<<<<< HEAD
          title="Execution"
          points={[
            "Strategy implementation with specialist partner facilitation",
            "Marketing, sales, finance, and investment banking support",
            "Investor-ready pitch decks",
            "Funding through a trusted investor network",
          ]}
          action={<KnowMore to="/strategy-execution" />}
        >
          <p className="prose-body">Implementation, Facilitation & Funding Support</p>
=======
          title={"Execution — Strategy Implementation, Facilitation & Funding Support"}
          action={<KnowMore to="/strategy-execution" />}
        >
          <h3 className="text-lg font-semibold mt-1">Strategy Implementation</h3>
          <p className="prose-body mt-2">
            Facilitating execution through a network of trusted specialist partners, including marketing
            specialists, sales professionals, finance experts, and investment bankers.
          </p>

          <h3 className="text-lg font-semibold mt-4">Funding Support</h3>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Creating investor-ready pitch decks</li>
            <li>Facilitating funding through our trusted investor network</li>
          </ul>
>>>>>>> master
        </ServiceBlock>
      </ServiceCatalog>

      <Section className="!py-12 sm:!py-14 md:!py-16" tone="muted">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="relative grid items-start gap-8 border-b border-hairline pb-10 sm:gap-10 sm:pb-12 md:grid-cols-12 md:gap-16 md:pb-14">
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent" />
            <div className="space-y-4 pl-4 sm:space-y-5 sm:pl-5 md:col-span-7 md:pl-7">
              <p className="kicker">Industries</p>
              <h2 className="text-[1.75rem] leading-tight font-normal sm:text-3xl md:text-[2.35rem]">
                Industries We Serve
              </h2>
              <p className="prose-body">
                We work across four core sectors: FMCG (foods, personal care, and home care), fashion
                and lifestyle, engineering and technology, manufacturing, and consumer services. Each
                comes with its own consumer behavior, channel structure, and growth challenges, and
                our research and strategy work is built around that difference rather than a generic
                template.
              </p>
            </div>
            <div className="space-y-4 pl-4 sm:pl-5 md:col-span-5 md:pl-0 md:pt-8">
              <p className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                Focus sectors
              </p>
              <MetaTags
                items={["FMCG", "Fashion & Lifestyle", "Engineering & Technology", "Manufacturing"]}
              />
            </div>
          </Reveal>

          <div className="pt-8 sm:pt-10 md:pt-12">
            <Reveal>
              <SectionRule>Sector coverage</SectionRule>
            </Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((industry, i) => (
                <Reveal
                  key={industry}
                  delay={i * 0.04}
                  className="group flex items-start gap-3 border border-hairline bg-background/50 px-4 py-3.5 transition-colors hover:border-gold/40 sm:gap-4 sm:px-5 sm:py-4"
                >
                  <span className="mt-0.5 font-sans text-[0.65rem] font-semibold tracking-[0.16em] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-sans text-sm font-medium leading-snug md:text-[0.95rem]">
                    {industry}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="!py-12 sm:!py-14 md:!py-16" tone="ink">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <SectionRule>Selected clients</SectionRule>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="max-w-2xl text-[1.75rem] leading-tight font-normal text-ink-foreground sm:text-3xl md:text-[2.35rem]">
              Brands We’ve Worked With
            </h2>
            <div className="mt-5 h-px w-16 bg-gold sm:mt-6 sm:w-24" />
          </Reveal>
<<<<<<< HEAD
          <Reveal delay={0.12} className="mt-8 border border-white/10 bg-white/5 p-4 sm:mt-12 sm:p-6 md:p-10">
            <img
              src={brandLogos}
              alt="Logos of brands we have worked with"
              loading="lazy"
              width={1600}
              height={900}
              className="w-full object-contain"
            />
          </Reveal>
=======

          <Reveal delay={0.12} className="mt-8 sm:mt-12">
            <div className="overflow-hidden rounded border border-white/10 bg-white/[0.02] py-4 sm:py-5">
              <div className="brand-marquee flex min-w-max items-center gap-5 sm:gap-7">
                {clientLogoTrack.map((logo, index) => (
                  <div
                    key={`${logo}-${index}`}
                    className="flex h-16 w-32 items-center justify-center rounded-md border border-white/5 bg-transparent px-3 py-2 sm:h-20 sm:w-40"
                  >
                    <img
                      src={`/individual_logos/${logo}`}
                      alt={`Client logo ${index + 1}`}
                      loading="lazy"
                      className="max-h-10 w-full object-contain sm:max-h-12"
                    />
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <style>{`
            @keyframes marquee {
              from {
                transform: translateX(0);
              }
              to {
                transform: translateX(-50%);
              }
            }

            .brand-marquee {
              animation: marquee 28s linear infinite;
              will-change: transform;
            }

            .brand-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
>>>>>>> master
        </div>
      </Section>

      <Section className="!py-12 sm:!py-14 md:!py-16" tone="muted">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="relative grid items-center gap-8 sm:gap-10 md:grid-cols-12 md:gap-16">
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent" />
            <div className="space-y-4 pl-4 sm:space-y-5 sm:pl-5 md:col-span-7 md:pl-7">
              <p className="kicker">Next step</p>
              <h2 className="text-[1.75rem] leading-tight font-normal sm:text-3xl md:text-[2.35rem]">
                Connect with us
              </h2>
              <div className="space-y-1 font-sans text-sm tracking-[0.08em] text-muted-foreground">
                <p className="break-all">business@instrex.in</p>
                <p>+91 7011845620</p>
              </div>
            </div>
            <div className="pl-4 sm:pl-5 md:col-span-5 md:flex md:justify-end md:pl-0">
              <Link
                to="/connect-with-us"
                className="group inline-flex w-full items-center justify-center gap-3 border border-foreground/25 px-8 py-4 font-sans text-[0.72rem] tracking-[0.2em] uppercase transition-colors hover:border-gold hover:text-gold sm:w-auto"
              >
                Submit your enquiry
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
