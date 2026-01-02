import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { SectionCards } from "@/components/section-cards";
import { ChartBarInteractive } from "@/components/ui/bar-chart-interactive";

export function MainDashboard() {
  return (
    <div className="w-full" >
      <SectionCards />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
      <div className="px-4 lg:px-6">
        <ChartBarInteractive />
      </div>
    </div>
  )
}