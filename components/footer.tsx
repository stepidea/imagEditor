import Link from "next/link"
import { BananaDecoration } from "@/components/banana-decoration"

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-card py-12">
      <BananaDecoration className="absolute bottom-4 right-10 rotate-[20deg] opacity-10" size={80} />

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍌</span>
            <span className="text-xl font-bold text-foreground">Nano Banana</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link href="#editor" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Editor
            </Link>
            <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Features
            </Link>
            <Link href="#showcase" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Showcase
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              FAQ
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Terms
            </Link>
          </nav>

          <p className="text-sm text-muted-foreground">© 2026 Nano Banana. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
