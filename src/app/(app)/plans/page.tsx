import { PageHeader } from "@/components/PageHeader";
import { PlansPricing } from "@/components/PlansPricing";
import { PlansCompare } from "@/components/PlansCompare";

export const metadata = { title: "Plans & Pricing · Sarmaya" };

export default function PlansPage() {
  return (
    <>
      <PageHeader
        title="Plans & Pricing"
        subtitle="Choose between flexible plans for casual users and active investors. Pick the one that fits your needs and start your journey today!"
        crumbs={[{ label: "Plans" }]}
      />

      <div className="space-y-10">
        <PlansPricing />
        <PlansCompare />
      </div>
    </>
  );
}
