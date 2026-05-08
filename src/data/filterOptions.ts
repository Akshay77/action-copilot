import { scenarios } from "@/data/scenarios";

const ALL = "All industries";

function uniq(labels: string[]): string[] {
  return [...new Set(labels)].sort((a, b) => a.localeCompare(b));
}

export const filterOptions = {
  industries: uniq([
    ALL,
    ...scenarios.flatMap((s) => [
      s.defaultFilters.industry,
      ...s.customers.map((c) => c.industry),
    ]),
  ]),
  segments: uniq([
    "All segments",
    ...scenarios.flatMap((s) => [
      s.defaultFilters.segment,
      ...s.customers.map((c) => c.segment_name),
    ]),
  ]),
  geographies: uniq([
    "All regions",
    ...scenarios.flatMap((s) => [
      s.defaultFilters.geography,
      ...s.customers.map((c) => c.geography),
    ]),
  ]),
  productLines: uniq([
    "All products",
    ...scenarios.flatMap((s) => [
      s.defaultFilters.productLine,
      ...s.customers.map((c) => c.product_line),
    ]),
  ]),
};

export function matchesFilters(
  row: {
    industry: string;
    segment_name: string;
    geography: string;
    product_line: string;
  },
  industry: string,
  segment: string,
  geography: string,
  productLine: string
): boolean {
  if (industry !== ALL && row.industry !== industry) return false;
  if (segment !== "All segments" && row.segment_name !== segment) return false;
  if (geography !== "All regions" && row.geography !== geography)
    return false;
  if (productLine !== "All products" && row.product_line !== productLine)
    return false;
  return true;
}
