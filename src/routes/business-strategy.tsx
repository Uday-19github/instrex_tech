import { createFileRoute } from "@tanstack/react-router";

import strategyArt from "@/assets/art-growth-blueprint.png";
import {
  BandLabel,
  NumberList,
  PageHeader,
  ServiceBlock,
  ServiceCatalog,
} from "@/components/site/Layout";

export const Route = createFileRoute("/business-strategy")({
  head: () => ({
    meta: [
      { title: "Business Strategy" },
      {
        name: "description",
        content:
          "Insight-driven Business Strategy, Go To Market Strategy, Brand Strategy, Financial Planning, and Market and Financial Feasibility.",
      },
      { property: "og:title", content: "Business Strategy" },
      {
        property: "og:description",
        content:
          "Growth in a competitive market comes from in-depth market and customer understanding, smart planning, precise execution, and continuous refinement.",
      },
    ],
  }),
  component: BusinessStrategy,
});

const sevenPs = [
  "Product",
  "Price",
  "Place",
  "Promotion",
  "People",
  "Process",
  "Physical Evidence",
];

function BusinessStrategy() {
  return (
    <>
      <PageHeader
        kicker="Strategy"
        title="Business Strategy"
        image={strategyArt}
        imageAlt="Business growth blueprint and strategic planning"
      />

      <ServiceCatalog
        tags={["Go To Market", "Brand Strategy", "Financial Planning", "Feasibility"]}
        intro={
          <>
            <p className="prose-body">
              Growth in a competitive market comes from in-depth market and customer understanding,
              smart planning, precise execution, and continuous refinement.
            </p>
            <p className="prose-body">
              Our business strategy consulting approach is built on deep insights and aligns
              resources, priorities, and market opportunities to create measurable, long-term value
              for FMCG, fashion, lifestyle, engineering, technology, and manufacturing companies
              across India.
            </p>
          </>
        }
      >
        <ServiceBlock
          index="01"
          title="Go To Market Strategy"
          points={[
            "Close gaps between product, customer need, pricing, communication, and channel access",
            "Build GTM plans from market and consumer insights — not assumptions",
            "Align every part of the launch using the 7P marketing framework",
            "Support FMCG launches, fashion and lifestyle entry, and engineering, technology, or manufacturing scale-up",
          ]}
        >
          <p className="prose-body">
            Many strong products fail to gain traction because go-to-market planning is weak —
            misaligned with customers, poorly communicated, incorrectly priced, or unavailable in the
            right channels.
          </p>
          <div className="space-y-3 rounded-sm border border-hairline bg-muted/40 p-4">
            <BandLabel>7Ps of Marketing</BandLabel>
            <NumberList compact items={sevenPs} />
          </div>
        </ServiceBlock>

        <ServiceBlock
          index="02"
          title="Brand Strategy"
          points={[
            "Define brand purpose, values, personality, and positioning with clarity",
            "Build consistency across design and communication at every touchpoint",
            "Ground brand decisions in market and consumer research, not opinion",
            "Create an identity framework that guides design, communication, and marketing",
          ]}
        >
          <p className="prose-body">
            Strong brands succeed because they stay clear and consistent — and that consistency is
            what builds trust over time.
          </p>
        </ServiceBlock>

        <ServiceBlock
          index="03"
          title="Financial Planning"
          points={[
            "Long-term and mid-term financial planning",
            "Functional and operational planning",
            "Clear goals, efficient resource allocation, and early risk anticipation",
            "Decisions backed by financial insight and aligned to long-term objectives",
          ]}
        >
          <p className="prose-body">
            Good financial planning helps organizations set clear goals, allocate resources
            efficiently, and anticipate challenges early.
          </p>
        </ServiceBlock>

        <ServiceBlock
          index="04"
          title="Market and Financial Feasibility"
          points={[
            "Test commercial and financial viability before market entry or launch",
            "Combine market research with financial modeling in one assessment",
            "Validate real customer demand, number integrity, and actual risk",
            "Go beyond technical or capex-only feasibility studies with research-led insight",
          ]}
        >
          <p className="prose-body">
            Before committing to a new venture, product launch, or market entry, the real question is
            whether it will work — commercially and financially.
          </p>
        </ServiceBlock>
      </ServiceCatalog>
    </>
  );
}
