"use client"

import Image from "next/image"
import { useState } from "react"

export function ImperiumHeader() {
  const [logoError, setLogoError] = useState(false)
  const [tryHorizontal, setTryHorizontal] = useState(false)

  const logoSrc = tryHorizontal 
    ? "/imperium/logohorizontal.png" 
    : "/imperium/logovertical.png"

  const handleError = () => {
    if (!tryHorizontal) {
      setTryHorizontal(true)
    } else {
      setLogoError(true)
    }
  }

  return (
    <header className="w-full py-12 flex justify-center items-center">
      <div className="relative h-24 w-auto">
        <Image
          src={logoSrc}
          alt="Imperium Logo"
          width={300}
          height={96}
          className="h-24 w-auto object-contain"
          onError={handleError}
          priority
        />
      </div>
    </header>
  )
}
