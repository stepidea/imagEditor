import { Card } from "@/components/ui/card"
import { MessageSquare, User, Mountain, Zap, Images, Users } from "lucide-react"

const features = [
  {
    icon: MessageSquare,
    title: "Natural Language Editing",
    description:
      "Edit images using simple text prompts. Nano Banana AI understands complex instructions like GPT for images.",
  },
  {
    icon: User,
    title: "Character Consistency",
    description:
      "Maintain perfect character details across edits. This model excels at preserving faces and identities.",
  },
  {
    icon: Mountain,
    title: "Scene Preservation",
    description: "Seamlessly blend edits with original backgrounds. Superior scene fusion compared to Flux Kontext.",
  },
  {
    icon: Zap,
    title: "One-Shot Editing",
    description:
      "Perfect results in a single attempt. Nano Banana solves one-shot image editing challenges effortlessly.",
  },
  {
    icon: Images,
    title: "Multi-Image Context",
    description: "Process multiple images simultaneously. Support for advanced multi-image editing workflows.",
  },
  {
    icon: Users,
    title: "AI UGC Creation",
    description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing campaigns.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-banana-dark">Core Features</h2>
          <h3 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Why Choose Nano Banana?</h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Nano Banana is the most advanced AI image editor. Revolutionize your photo editing with natural language
            understanding.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-border/60 bg-card p-6 transition-all hover:border-banana/50 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-lg bg-banana/10 p-3 text-banana-dark transition-colors group-hover:bg-banana/20">
                <feature.icon className="h-6 w-6" />
              </div>
              <h4 className="mb-2 font-semibold text-foreground">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
