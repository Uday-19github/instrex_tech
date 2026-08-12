import { createFileRoute } from "@tanstack/react-router";

import executionArt from "@/assets/art-strategy-implementation.png";
import { PageHeader, ServiceBlock, ServiceCatalog } from "@/components/site/Layout";

export const Route = createFileRoute("/strategy-execution")({
  head: () => ({
    meta: [
      { title: "Strategy Execution & Funding Support" },
      {
        name: "description",
        content:
          "We convert strategic goals into clear, actionable plans with defined timelines, responsibilities, and measurable outcomes.",
      },
      { property: "og:title", content: "Strategy Execution & Funding Support" },
      {
        property: "og:description",
        content:
          "Strategy Implementation and Funding Support — a strategy is only useful once it leaves the slide deck.",
      },
    ],
  }),
  component: StrategyExecution,
});

function StrategyExecution() {
  return (
    <>
      <PageHeader
        kicker="Execution"
        title="Strategy Execution"
        image={executionArt}
        imageAlt="Strategy implementation with specialist partners"
      />

      <ServiceCatalog
        tags={["Implementation", "Specialist Partners", "Funding Support", "Pitch Decks"]}
        intro={
          <>
            <p className="prose-body">
              A strategy is only useful once it leaves the slide deck. We convert strategic goals
              into clear, actionable plans with defined timelines, responsibilities, and measurable
              outcomes.
            </p>
            <p className="prose-body">
              Execution is backed by specialist partners, and high-potential startups are connected
              with the right investors through transparent due diligence and investor-ready
              materials.
            </p>
          </>
        }
      >
        <ServiceBlock
          index="01"
          title="Strategy Implementation"
          points={[
            "Turn strategic goals into actionable plans with clear timelines",
            "Define ownership, responsibilities, and measurable outcomes",
            "Track milestones so progress stays visible and accountable",
            "Bring in trusted specialists — marketing, finance, investment banking, and domain experts — exactly where needed",
          ]}
        >
          <p className="prose-body">
            Execution is the standard we hold every engagement to: strategy only matters when it
            moves from slides into delivery.
          </p>
        </ServiceBlock>

        <ServiceBlock
          index="02"
          title="Funding Support"
          points={[
            "Connect high-potential startups with early-stage HNI investors in India",
            "Run transparent due diligence so founders meet the right investors",
            "Build investor-ready pitch decks grounded in real data",
            "Clarify value proposition, market opportunity, and growth potential",
          ]}
        >
          <p className="prose-body">
            We help founders raise with clarity — pairing the right capital with materials that show
            the business case without relying on assumptions.
          </p>
        </ServiceBlock>
      </ServiceCatalog>
    </>
  );
}
