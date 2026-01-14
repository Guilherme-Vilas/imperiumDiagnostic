"use client"

import { useState, useEffect } from "react"

interface ImperiumColors {
  primary: string
  secondary: string
  accent: string
  background: string
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0,
    s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6
        break
      case g:
        h = ((b - r) / d + 2) / 6
        break
      case b:
        h = ((r - g) / d + 4) / 6
        break
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  }
}

export function useImperiumColors(): ImperiumColors {
  const [colors, setColors] = useState<ImperiumColors>({
    primary: "217.2 91.2% 59.8%", // Azul padrão
    secondary: "217.2 32.6% 17.5%", // Cinza padrão
    accent: "224.3 76.3% 48%", // Roxo padrão
    background: "222.2 84% 4.9%", // Preto padrão
  })

  useEffect(() => {
    const extractColors = async () => {
      try {
        const processLogo = (logoSrc: string) => {
          const logoImg = new Image()
          logoImg.crossOrigin = "anonymous"
          logoImg.src = logoSrc

          logoImg.onload = () => {
            const canvas = document.createElement("canvas")
            const ctx = canvas.getContext("2d")
            if (!ctx) return

            canvas.width = logoImg.width
            canvas.height = logoImg.height
            ctx.drawImage(logoImg, 0, 0)

            const samplePoints = [
              [0.1, 0.5],
              [0.5, 0.5],
              [0.9, 0.5],
            ]

            const logoColors: string[] = []
            samplePoints.forEach(([x, y]) => {
              const pixel = ctx.getImageData(
                Math.floor(x * canvas.width),
                Math.floor(y * canvas.height),
                1,
                1
              ).data
              const [r, g, b] = pixel
              logoColors.push(`rgb(${r}, ${g}, ${b})`)
            })

            const bgImg = new Image()
            bgImg.crossOrigin = "anonymous"
            bgImg.src = "/imperium/fundoclassico.png"

            bgImg.onload = () => {
              const bgCanvas = document.createElement("canvas")
              const bgCtx = bgCanvas.getContext("2d")
              if (!bgCtx) return

              bgCanvas.width = Math.min(bgImg.width, 200)
              bgCanvas.height = Math.min(bgImg.height, 200)
              bgCtx.drawImage(bgImg, 0, 0, bgCanvas.width, bgCanvas.height)

              const imageData = bgCtx.getImageData(0, 0, bgCanvas.width, bgCanvas.height)
              const pixels = imageData.data
              let r = 0,
                g = 0,
                b = 0,
                count = 0

              for (let i = 0; i < pixels.length; i += 16) {
                r += pixels[i]
                g += pixels[i + 1]
                b += pixels[i + 2]
                count++
              }

              r = Math.floor(r / count)
              g = Math.floor(g / count)
              b = Math.floor(b / count)

              const bgHsl = rgbToHsl(r, g, b)

              const logoRgb = logoColors[1]?.match(/\d+/g)
              if (logoRgb) {
                const [lr, lg, lb] = logoRgb.map(Number)
                const logoHsl = rgbToHsl(lr, lg, lb)

                setColors({
                  primary: `${logoHsl.h} ${logoHsl.s}% ${Math.min(logoHsl.l, 70)}%`,
                  secondary: `${bgHsl.h} ${bgHsl.s}% ${Math.max(bgHsl.l - 20, 15)}%`,
                  accent: `${(logoHsl.h + 30) % 360} ${Math.min(logoHsl.s + 10, 80)}% ${Math.min(logoHsl.l + 10, 75)}%`,
                  background: `${bgHsl.h} ${bgHsl.s}% ${Math.max(bgHsl.l - 40, 5)}%`,
                })
              }
            }

            bgImg.onerror = () => {
              const logoRgb = logoColors[1]?.match(/\d+/g)
              if (logoRgb) {
                const [lr, lg, lb] = logoRgb.map(Number)
                const logoHsl = rgbToHsl(lr, lg, lb)
                setColors((prev) => ({
                  ...prev,
                  primary: `${logoHsl.h} ${logoHsl.s}% ${Math.min(logoHsl.l, 70)}%`,
                }))
              }
            }
          }

          logoImg.onerror = () => {
            if (logoSrc.includes("logovertical")) {
              processLogo("/imperium/logohorizontal.png")
            } else {
              console.warn("Não foi possível carregar logo para extrair cores")
            }
          }
        }

        processLogo("/imperium/logovertical.png")
      } catch (error) {
        console.warn("Erro ao extrair cores:", error)
      }
    }

    extractColors()
  }, [])

  return colors
}
