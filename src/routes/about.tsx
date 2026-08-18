import { createFileRoute } from "@tanstack/react-router";

import approachImage from "@/assets/about-approach.jpg";
import ashutoshImage from "@/assets/ashutosh-tyagi.png";
import { Reveal } from "@/components/site/Reveal";
import {
  GoldList,
  MetaTags,
  PageHeader,
  Section,
  ServiceBlock,
  ServiceCatalog,
} from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Our Approach and Our Team" },
      {
        name: "description",
        content:
          "Sustainable business success is built on insight, not instinct. Meet the approach and our network of senior experts.",
      },
      { property: "og:title", content: "About — Our Approach and Our Team" },
      {
        property: "og:description",
        content:
          "Our team is a network of senior experts in Marketing, Sales, Finance, Supply Chain, IT, and Operations.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader
        kicker="About"
        title="Our Approach"
        image={approachImage}
        imageAlt="Executive reviewing business data visualisations"
      />

      <ServiceCatalog
<<<<<<< HEAD
        offeringsLabel="How we work"
=======
        offeringsLabel=""
>>>>>>> master
        tags={["FMCG", "Fashion", "Engineering", "Manufacturing", "Start-ups", "Enterprises"]}
        intro={
          <>
            <p className="prose-body">
              Over the years, we’ve worked with both established enterprises and agile start-ups
              across industries in India, from FMCG and fashion to engineering and manufacturing. The
              lesson that comes up again and again: sustainable business success is built on insight,
              not instinct. Every strategic move should be guided by facts, data, and a clear
              understanding of the market.
            </p>
            <p className="prose-body">
              As a market research and business strategy consulting firm, our goal has always been to
              help leaders uncover opportunities, reduce risk, and make well-informed decisions,
              whether the work is business planning, go-to-market strategy, brand development, market
              research, or financial analysis.
            </p>
          </>
        }
<<<<<<< HEAD
      >
        <ServiceBlock
          index="01"
          title="Insight, not instinct"
          points={[
            "Guide every strategic move with facts, data, and market understanding",
            "Build decisions on research-backed clarity rather than assumptions",
            "Focus on sustainable success across changing market conditions",
          ]}
        >
          <p className="prose-body">
            Sustainable business success is built on insight — not instinct. That principle shapes
            how we advise every engagement.
          </p>
        </ServiceBlock>

        <ServiceBlock
          index="02"
          title="Decisions that reduce risk"
          points={[
            "Uncover growth opportunities with clear market evidence",
            "Reduce business risk before capital and resources are committed",
            "Support leaders with well-informed, actionable recommendations",
          ]}
        >
          <p className="prose-body">
            We help leaders move with confidence — whether the work is planning, go-to-market, brand,
            research, or financial analysis.
          </p>
        </ServiceBlock>
      </ServiceCatalog>
=======
      />
>>>>>>> master

      <Section className="!py-14 md:!py-16" tone="muted">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="relative grid items-start gap-10 border-b border-hairline pb-12 md:grid-cols-12 md:gap-16 md:pb-14">
            <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-gold via-gold/40 to-transparent md:h-[calc(100%-0.5rem)]" />
            <div className="space-y-5 pl-5 md:col-span-7 md:pl-7">
              <p className="kicker">Our Team</p>
              <p className="prose-body">
                Our team is a network of senior experts in Marketing, Sales, Finance, Supply Chain,
                IT, and Operations, most of whom have held CXO or business head roles in reputed
                organizations.
              </p>
              <p className="prose-body">
                Team members are brought onto a project based on the expertise it needs, so clients
                get direct access to relevant experience rather than a generalist team stretched
                across every function.
              </p>
            </div>
            <div className="space-y-4 pl-5 md:col-span-5 md:pl-0 md:pt-8">
              <p className="font-sans text-[0.68rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                Expertise across
              </p>
              <MetaTags
                items={["Marketing", "Sales", "Finance", "Supply Chain", "IT", "Operations"]}
              />
            </div>
          </Reveal>

<<<<<<< HEAD
          <div className="pt-10 md:pt-12">
            <Reveal className="mb-8 flex items-center gap-5">
              <p className="kicker shrink-0">Team model</p>
              <span className="h-px flex-1 bg-hairline" />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2 md:gap-6">
              <ServiceBlock
                index="01"
                title="Senior specialist network"
                points={[
                  "Senior experts across Marketing, Sales, Finance, Supply Chain, IT, and Operations",
                  "Most have held CXO or business head roles in reputed organizations",
                  "Depth of experience applied directly to client challenges",
                ]}
              />
              <ServiceBlock
                index="02"
                title="Project-fit staffing"
                points={[
                  "Team members are selected based on the expertise each project needs",
                  "Clients get relevant specialists — not a stretched generalist bench",
                  "Direct access to the experience that moves the work forward",
                ]}
              />
            </div>
          </div>
=======
          <div className="pt-10 md:pt-12" />
>>>>>>> master
        </div>
      </Section>

      <Section className="!py-14 md:!py-16" tone="ink">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="mb-8 flex items-center gap-5">
            <p className="kicker shrink-0">Leadership</p>
            <span className="h-px flex-1 bg-white/15" />
          </Reveal>

          <div className="grid items-stretch gap-6 md:grid-cols-[0.9fr_1.1fr] md:gap-8">
            <Reveal className="group relative border border-white/12 bg-white/5 p-6 md:p-8">
              <div className="absolute top-0 left-0 h-full w-[2px] bg-gold" />
              <div className="overflow-hidden bg-charcoal">
                <img
                  src={ashutoshImage}
                  alt="Ashutosh Tyagi, Director and Partner"
                  width={375}
                  height={542}
                  loading="eager"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover object-[center_18%]"
                />
              </div>
              <div className="mt-6 space-y-2">
                <p className="font-sans text-[0.68rem] font-semibold tracking-[0.18em] text-gold uppercase">
                  Director and Partner
                </p>
                <p className="font-display text-2xl leading-snug text-ink-foreground md:text-[1.75rem]">
                  Ashutosh Tyagi
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="relative flex h-full flex-col border border-white/12 bg-white/5 p-6 md:p-8"
            >
              <div className="absolute top-0 left-0 h-full w-[2px] bg-gold/50" />
              <p className="kicker">Profile</p>
              <div className="mt-5 space-y-4">
                <p className="prose-body">
                  Ashutosh leads the consulting practice. Before founding the firm, he held senior
                  roles at Airtel, Kantar IMRB, Reliance, Globacom in Nigeria, Amway, and Vertebrand
                  Consulting, working across telecom, market research, FMCG, and consulting.
                </p>
                <p className="prose-body">
                  He holds an MBA from IIM Kozhikode and a B.Tech from Delhi University, giving him
                  both the managerial and technical grounding the work needs.
                </p>
                <p className="prose-body">
                  He works directly with senior business leaders, turning data into direction and
                  strategy into results they can measure.
                </p>
              </div>
              <div className="mt-auto border-t border-white/12 pt-5">
                <p className="mb-3 font-sans text-[0.65rem] font-semibold tracking-[0.18em] text-ink-foreground/55 uppercase">
                  Key points
                </p>
                <GoldList
                  items={[
                    "Leads the consulting practice end to end",
                    "Senior experience across Airtel, Kantar IMRB, Reliance, Globacom, Amway, and Vertebrand",
                    "MBA, IIM Kozhikode · B.Tech, Delhi University",
                    "Turns data into direction and strategy into measurable results",
                  ]}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
