import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
    image: "/majestic-mountain-landscape-with-snow-peaks-and-dr.jpg",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
    image: "/beautiful-zen-garden-with-cherry-blossoms-and-ston.jpg",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
    image: "/tropical-beach-sunset-with-palm-trees-and-crystal-.jpg",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
    image: "/northern-lights-aurora-borealis-over-snowy-mountai.jpg",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="border-t border-border/40 bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-banana-dark">Showcase</h2>
          <h3 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Lightning-Fast AI Creations</h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">See what Nano Banana generates in milliseconds</p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="group overflow-hidden border-border/60 bg-card transition-all hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-banana/90 px-3 py-1 text-xs font-medium text-foreground">
                  <Zap className="h-3 w-3" />
                  Nano Banana Speed
                </div>
              </div>
              <div className="p-6">
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">Experience the power of Nano Banana yourself</p>
          <Button size="lg" className="gap-2 bg-banana hover:bg-banana-dark text-foreground">
            Try Nano Banana Generator
            <span>🍌</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
