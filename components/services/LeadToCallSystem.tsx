"use client";

import { useState } from "react";
import { Container } from "@/components/shared/Container";
import { CTAButton } from "@/components/shared/CTAButton";
import { IconCard } from "@/components/visuals/IconCard";
import {
  PipelineJourney,
  highlightPipelineNode,
} from "@/components/visuals/PipelineJourney";
import { getVisualIcon } from "@/components/visuals/icons";
import { BOOK_LINK } from "@/data/navigation";
import { BUILD_TIMELINE, LEAD_MODULES, PIPELINE_NODES } from "@/data/visuals";
import { cn } from "@/lib/utils";

export function LeadToCallSystem() {
  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <>
      <section id="lead-to-call-system" className="bg-cream py-20 sm:py-24">
        <Container size="wide" className="max-w-[1200px]">
          <p className="text-[11px] font-semibold uppercase tracking-label text-navy/55">
            The Lead-to-Call System
          </p>
          <h2 className="mt-4 font-tight text-3xl font-semibold text-navy sm:text-4xl">
            Six modules.{" "}
            <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
              One pipeline.
            </span>
          </h2>
          <p className="mt-3 max-w-xl text-base text-navy/60">
            Scoped and quoted after your Pipeline Report.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" aria-hidden>
            {PIPELINE_NODES.map((node) => (
              <span
                key={node.id}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-label",
                  activeNode === node.id
                    ? "bg-amber text-ink"
                    : "bg-navy/5 text-navy/45",
                )}
              >
                {node.label}
              </span>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LEAD_MODULES.map((mod, index) => (
              <div key={mod.id} className="relative">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-label text-amber">
                  Step {index + 1}
                </p>
                <IconCard
                  icon={getVisualIcon(mod.icon)}
                  title={mod.title}
                  line={mod.line}
                  tone="light"
                  active={activeModule === mod.id}
                  onActivate={() => {
                    setActiveModule(mod.id);
                    setActiveNode(mod.nodeId);
                    highlightPipelineNode(mod.nodeId);
                  }}
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <PipelineJourney compact />

      <section className="bg-cream py-20 sm:py-24">
        <Container size="wide" className="max-w-[1200px]">
          <h2 className="font-tight text-3xl font-semibold text-navy sm:text-4xl">
            Build and{" "}
            <span className="text-amber underline decoration-amber decoration-2 underline-offset-[0.18em]">
              install.
            </span>
          </h2>
          <p className="mt-3 text-sm font-semibold uppercase tracking-label text-amber">
            {BUILD_TIMELINE.label}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {BUILD_TIMELINE.items.map((item) => (
              <IconCard
                key={item.id}
                icon={getVisualIcon(item.icon)}
                title={item.title}
                line={item.line}
                tone="light"
              />
            ))}
          </div>

          <div className="mt-10">
            <CTAButton href={BOOK_LINK.href} variant="amber" size="lg" withArrow>
              Apply for Your Free Pipeline Assessment
            </CTAButton>
          </div>
        </Container>
      </section>
    </>
  );
}
