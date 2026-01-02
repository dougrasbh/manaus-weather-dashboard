import { Droplets, Feather, Gauge, Sun, Thermometer, Wind } from "lucide-react"
import { CardComponent } from "./Card"

export function SectionCards() {
  return (
    <div
      className="
        h-full
        grid 
        grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-6
        gap-4 
        px-4
        *:data-[slot=card]:bg-gradient-to-t
        *:data-[slot=card]:from-primary/5
        *:data-[slot=card]:to-card
        dark:*:data-[slot=card]:bg-card
        *:data-[slot=card]:shadow-xs
      "
    >
      <CardComponent
        title="Temperatura"
        content="32°C"
        icon={<Thermometer width={24} color="#1C71BC" />}
      />
      <CardComponent
        title="Umidade"
        content="70%" 
        icon={<Droplets width={24} color="#1C71BC" />}
      />
      <CardComponent
        title="Ponto de Orvalho"
        content="22°C"
        icon={<Feather width={24} color="#1C71BC" />}
      />
      <CardComponent
        title="Pressão"
        content="1013 hPa"
        icon={<Gauge width={24} color="#1C71BC" />}
      />
      <CardComponent
        title="Vento"
        content="5 km/h"
        icon={<Wind width={24} color="#1C71BC" />}
      />
      <CardComponent
        title="Radiação Solar"
        content="200 W/m²"
        icon={<Sun width={24} color="#1C71BC" />}
      />
    </div>
  )
}
