"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { navItems, profile } from "@/lib/content"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-ink/20 bg-note">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="text-lg font-bold" onClick={() => setOpen(false)}>
          {profile.name}
        </a>
        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="py-2 underline-offset-4 hover:underline">
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-ink/20 px-5 py-2 md:hidden">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="block py-3 text-lg" onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
