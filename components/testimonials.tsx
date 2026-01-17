import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "AIArtistPro",
    role: "Digital Creator",
    avatar: "AA",
    content:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of Flux Kontext!",
  },
  {
    name: "ContentCreator",
    role: "UGC Specialist",
    avatar: "CC",
    content:
      "Creating consistent AI influencers has never been easier. It maintains perfect face details across edits!",
  },
  {
    name: "PhotoEditor",
    role: "Professional Editor",
    avatar: "PE",
    content: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
  },
]

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-banana-dark">User Reviews</h2>
          <h3 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">What creators are saying</h3>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/60 bg-card p-6">
              <div className="mb-4 flex items-center gap-3">
                <Avatar className="h-12 w-12 border-2 border-banana/30">
                  <AvatarImage
                    src={`/professional-avatar.png?height=48&width=48&query=professional avatar ${testimonial.name}`}
                  />
                  <AvatarFallback className="bg-banana/10 text-banana-dark">{testimonial.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-muted-foreground">&ldquo;{testimonial.content}&rdquo;</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
