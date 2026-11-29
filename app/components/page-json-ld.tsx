import { JsonLd } from "@/app/components/json-ld";
import {
  pageGraph,
  type PageStructuredDataInput,
} from "@/app/lib/structured-data/graph";

/** Page-level JSON-LD. Clinic and website entities are rendered once from the root layout. */
export function PageJsonLd(input: PageStructuredDataInput) {
  const data = pageGraph(input);
  if (!data) return null;
  return <JsonLd data={data} />;
}
