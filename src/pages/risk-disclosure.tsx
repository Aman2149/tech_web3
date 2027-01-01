import { LegalPagePlaceholder } from "@/components/legal-placeholder";
import { usePageMeta } from "@/hooks/use-page-meta";

export default function RiskDisclosurePage() {
  usePageMeta(
    "Risk Disclosure",
    "Trading can lose money. Read how Tachyon IFSC describes that risk before you go further.",
  );
  return (
    <LegalPagePlaceholder
      title="Risk Disclosure"
      summary="Trading can lose money. Read this before you go further."
    />
  );
}
