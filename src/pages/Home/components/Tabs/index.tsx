import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { MainDashboard } from "./MainDashboard"

export function TabsDemo() {
  return (
    <Tabs defaultValue="last24hours">
      <TabsList>
        <TabsTrigger value="last24hours">Últimas 24 horas</TabsTrigger>
        <TabsTrigger value="historical">Médias Históricas</TabsTrigger>
        <TabsTrigger value="comparative">Comparativos</TabsTrigger>
      </TabsList>
      <TabsContent value="last24hours">
        <MainDashboard />
      </TabsContent>
    </Tabs>
  )
}
