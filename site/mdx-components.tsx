import type { MDXComponents } from "mdx/types";
import { Callout, DataSamples, FlowDiagram, Figure, Metric, MetricGrid, Pipeline } from "@/components/mdx/blocks";
import { ChurnExplorer } from "@/components/mdx/ChurnExplorer";

/** Components available in every case-study MDX file without importing them. */
const components: MDXComponents = { Callout, DataSamples, FlowDiagram, Figure, Metric, MetricGrid, Pipeline, ChurnExplorer };

export function useMDXComponents(): MDXComponents {
  return components;
}
