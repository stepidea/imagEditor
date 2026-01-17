import { Button } from "@/components/ui/button"
import { BananaDecoration } from "@/components/banana-decoration"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <BananaDecoration className="absolute -left-10 top-20 rotate-[-30deg] opacity-20" size={120} />
      <BananaDecoration className="absolute -right-5 top-40 rotate-[25deg] opacity-20" size={100} />
      <BananaDecoration className="absolute left-1/4 bottom-10 rotate-[15deg] opacity-15" size={80} />

      <div className="container mx-auto px-4 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-banana/30 bg-banana/10 px-4 py-2 text-sm">
          <span className="text-lg">🍌</span>
          <span className="text-foreground">The AI model that outperforms Flux Kontext</span>
          <span className="text-banana-dark">Try Now →</span>
        </div>

        <h1 className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          Nano Banana
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
          Transform any image with simple text prompts. Nano Banana&apos;s advanced model delivers consistent character
          editing and scene preservation that surpasses Flux Kontext. Experience the future of AI image editing.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="gap-2 bg-banana hover:bg-banana-dark text-foreground">
            Start Editing
            <span>🍌</span>
          </Button>
          <Button size="lg" variant="outline">
            View Examples
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            One-shot editing
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Multi-image support
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500" />
            Natural language
          </div>
        </div>
      </div>
    </section>
  )
}
