import { cn } from "@/lib/utils"

interface BananaDecorationProps {
  className?: string
  size?: number
}

export function BananaDecoration({ className, size = 60 }: BananaDecorationProps) {
  return (
    <svg
      className={cn("text-banana", className)}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M75 20C65 15 50 18 40 30C30 42 25 60 30 75C32 80 38 82 45 80C55 77 65 65 72 50C79 35 80 23 75 20Z"
        fill="currentColor"
      />
      <path d="M75 20C73 18 70 17 67 17" stroke="#8B7355" strokeWidth="3" strokeLinecap="round" />
      <path d="M45 35C50 32 58 35 63 42" stroke="#F5DEB3" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
