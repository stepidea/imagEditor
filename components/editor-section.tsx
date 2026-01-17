"use client"

import type React from "react"

import { useEffect, useRef, useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Maximize2, Minus, Plus, Upload, ImageIcon, Sparkles, X, Loader2 } from "lucide-react"

export function EditorSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [prompt, setPrompt] = useState("")
  const [selectedModel, setSelectedModel] = useState("nano-banana")
  const [isDragging, setIsDragging] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [outputs, setOutputs] = useState<string[]>([])
  const [outputStatus, setOutputStatus] = useState<Record<number, "loading" | "loaded" | "error">>({})
  const [enhanceQuality, setEnhanceQuality] = useState(true)
  const [preview, setPreview] = useState<{ src: string; index: number } | null>(null)
  const [previewZoom, setPreviewZoom] = useState(1)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const clearImage = () => {
    setSelectedImage(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const generate = async () => {
    setError(null)
    setOutputs([])
    setOutputStatus({})

    if (!selectedImage) {
      setError("Please add an image first.")
      return
    }
    if (!prompt.trim()) {
      setError("Please enter a prompt.")
      return
    }
    if (selectedModel !== "nano-banana") {
      setError("Only Nano Banana (Gemini 2.5 Flash Image) is wired up right now.")
      return
    }

    setIsGenerating(true)
    try {
      const finalPrompt = enhanceQuality
        ? `${prompt}\n\nStyle/quality: high resolution, sharp, detailed, clean, natural colors, good lighting, no blur, no artifacts.`
        : prompt

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: finalPrompt, imageDataUrl: selectedImage }),
      })

      const data = (await res.json().catch(() => ({}))) as { images?: string[]; error?: string }
      if (!res.ok) throw new Error(data.error || "Generate failed")

      const images = Array.isArray(data.images) ? data.images : []
      if (images.length === 0) throw new Error("No image returned")
      // Initialize per-image status up-front. Avoid using an effect that can race with fast onLoad.
      setOutputStatus(Object.fromEntries(images.map((_, i) => [i, "loading"])))
      setOutputs(images)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generate failed")
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    // Reset zoom whenever opening a new preview.
    if (!preview) return
    setPreviewZoom(1)
  }, [preview])

  const downloadImage = async (src: string, filename: string) => {
    // Best-effort download that works for both data URLs and remote URLs.
    try {
      if (src.startsWith("data:")) {
        const a = document.createElement("a")
        a.href = src
        a.download = filename
        a.click()
        return
      }

      const res = await fetch(src)
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = filename
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      // If CORS blocks fetch/download, at least open the image in a new tab.
      window.open(src, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <section id="editor" className="border-t border-border/40 bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-banana-dark">Get Started</h2>
          <h3 className="mt-2 text-3xl font-bold text-foreground md:text-4xl">Try The AI Editor</h3>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Experience the power of Nano Banana&apos;s natural language image editing. Transform any photo with simple
            text commands.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          {/* Prompt Engine */}
          <Card className="overflow-hidden border-border/60 bg-card">
            <div className="border-b border-border/60 bg-muted/50 px-6 py-4">
              <h4 className="font-semibold text-foreground">Prompt Engine</h4>
              <p className="text-sm text-muted-foreground">Transform your image with AI-powered editing</p>
            </div>

            <div className="p-6">
              <Tabs defaultValue="image-to-image" className="mb-6">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="image-to-image">Image to Image</TabsTrigger>
                  <TabsTrigger value="text-to-image">Text to Image</TabsTrigger>
                </TabsList>
              </Tabs>

              {/* Model Selection */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium text-foreground">AI Model Selection</label>
                <div className="flex flex-wrap gap-2">
                  {["nano-banana", "nano-banana-pro", "seedream-4"].map((model) => (
                    <button
                      key={model}
                      onClick={() => setSelectedModel(model)}
                      className={`rounded-full border px-4 py-2 text-sm transition-all ${
                        selectedModel === model
                          ? "border-banana bg-banana/20 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-banana/50"
                      }`}
                    >
                      {model === "nano-banana" && "BANANA "}
                      {model
                        .split("-")
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(" ")}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Nano Banana uses Gemini 2.5 Flash Image via OpenRouter.</p>
              </div>

              {/* Image Upload */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium text-foreground">Reference Image</label>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">Upload 1 image as the reference input.</p>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isGenerating}
                  >
                    {selectedImage ? "Replace Image" : "Add Image"}
                  </Button>
                </div>
                <div
                  className={`relative flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-all ${
                    isDragging ? "border-banana bg-banana/10" : "border-border hover:border-banana/50 hover:bg-muted/50"
                  } ${selectedImage ? "p-2" : "p-8"}`}
                  onDrop={handleDrop}
                  onDragOver={(e) => {
                    e.preventDefault()
                    setIsDragging(true)
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onClick={() => !selectedImage && fileInputRef.current?.click()}
                >
                  {selectedImage ? (
                    <div className="relative w-full">
                      <img
                        src={selectedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="h-auto max-h-[200px] w-full rounded-md object-contain"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          clearImage()
                        }}
                        className="absolute -right-2 -top-2 rounded-full bg-destructive p-1 text-destructive-foreground shadow-md hover:bg-destructive/90"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <Upload className="mb-3 h-10 w-10 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Click to upload</span> or drag and drop
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, WEBP up to 10MB</p>
                    </>
                  )}
                  <input
                    ref={fileInputRef}
                    id="file-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileSelect}
                  />
                </div>
              </div>

              {/* Prompt Input */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium text-foreground">Main Prompt</label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe how you want to edit the image..."
                  className="min-h-[100px] w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-banana focus:outline-none focus:ring-1 focus:ring-banana"
                />
                <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[hsl(var(--banana))]"
                    checked={enhanceQuality}
                    onChange={(e) => setEnhanceQuality(e.target.checked)}
                  />
                  Enhance quality (adds high-res/sharpness hints)
                </label>
                {error ? <p className="mt-2 text-sm text-destructive">{error}</p> : null}
              </div>

              <Button
                className="w-full gap-2 bg-banana text-foreground hover:bg-banana-dark"
                size="lg"
                onClick={generate}
                disabled={isGenerating}
              >
                {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                {isGenerating ? "Generating..." : "Generate Now"}
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="overflow-hidden border-border/60 bg-card">
            <div className="border-b border-border/60 bg-muted/50 px-6 py-4">
              <h4 className="font-semibold text-foreground">Output Gallery</h4>
              <p className="text-sm text-muted-foreground">Your ultra-fast AI creations appear here instantly</p>
            </div>

            <div className="min-h-[400px] p-6">
              {isGenerating ? (
                <div className="flex h-[360px] flex-col items-center justify-center">
                  <Loader2 className="h-10 w-10 animate-spin text-muted-foreground" />
                  <p className="mt-4 text-sm text-muted-foreground">Generating...</p>
                </div>
              ) : outputs.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {outputs.map((src, i) => (
                    <div key={`${src}-${i}`} className="overflow-hidden rounded-lg border border-border bg-muted/30">
                      <div className="p-3">
                        <div
                          className="relative w-full overflow-y-auto rounded-md border border-border/60 bg-background/50"
                        >
                          <img
                            src={src}
                            alt={`Output ${i + 1}`}
                            // Horizontal full-bleed (100%); vertical auto keeps original aspect ratio.
                            className="block h-auto w-full select-none transition-opacity duration-200 ease-out"
                            style={{ opacity: outputStatus[i] === "loaded" ? 1 : 0 }}
                            onLoad={() => setOutputStatus((prev) => ({ ...prev, [i]: "loaded" }))}
                            onError={() => setOutputStatus((prev) => ({ ...prev, [i]: "error" }))}
                          />

                          {outputStatus[i] !== "loaded" ? (
                            <div className="absolute inset-0 flex items-center justify-center">
                              {outputStatus[i] === "error" ? (
                                <div className="flex flex-col items-center gap-2 px-6 text-center">
                                  <ImageIcon className="h-10 w-10 text-muted-foreground" />
                                  <p className="text-sm text-muted-foreground">Image failed to load</p>
                                </div>
                              ) : (
                                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                              )}
                            </div>
                          ) : null}
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="w-full gap-2"
                            onClick={() => setPreview({ src, index: i })}
                          >
                            <Maximize2 className="h-4 w-4" />
                            View
                          </Button>
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="w-full gap-2"
                            onClick={() => downloadImage(src, `output-${i + 1}.png`)}
                          >
                            <Download className="h-4 w-4" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-[360px] flex-col items-center justify-center">
                  <div className="rounded-full bg-muted p-6">
                    <ImageIcon className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <h5 className="mt-4 font-medium text-foreground">Ready for generation</h5>
                  <p className="mt-2 text-center text-sm text-muted-foreground">
                    Add an image, write a prompt, then click Generate Now.
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      <Dialog open={!!preview} onOpenChange={(open) => (!open ? setPreview(null) : null)}>
        <DialogContent className="sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>{preview ? `Output ${preview.index + 1}` : "Preview"}</DialogTitle>
          </DialogHeader>

          {preview ? (
            <div className="grid gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setPreviewZoom((z) => Math.max(0.25, Math.round((z - 0.25) * 100) / 100))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setPreviewZoom((z) => Math.min(4, Math.round((z + 0.25) * 100) / 100))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                  <span className="text-sm text-muted-foreground">{Math.round(previewZoom * 100)}%</span>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="gap-2"
                  onClick={() => downloadImage(preview.src, `output-${preview.index + 1}.png`)}
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>

              <div className="max-h-[70vh] overflow-auto rounded-md border border-border bg-muted/30 p-2">
                <div className="flex justify-center">
                  <img
                    src={preview.src}
                    alt={`Output ${preview.index + 1}`}
                    className="block h-auto max-w-none transition-transform duration-200 ease-out"
                    style={{ transform: `scale(${previewZoom})`, transformOrigin: "top center" }}
                  />
                </div>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
