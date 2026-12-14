"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { demo } from "../access"

const links = [
  ["Features", "/#features"],
  ["Hospitals", "/#clients"],
  ["Mobile app", "/#app"],
  ["FAQ", "/#FAQ"],
  ["Privacy", "/privacy-policy"],
  ["Contact", "/#contactUs"],
]

export function NavigationMenuNew() {
  const [open, setOpen] = useState(false)
  return (
    <header id="mainLogo" className="fixed inset-x-0 top-0 z-50 bg-slate-950/95 text-white"
      onKeyDown={event => { if (event.key === "Escape") setOpen(false) }}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-10">
        <Link href="/" onClick={() => setOpen(false)}>
          <Image src="/HealersHealthcareOfficialLogo 1.png" alt="Healers Healthcare" priority
            width={150} height={56} className="h-auto w-28 sm:w-36" />
        </Link>
        <nav id="site-menu" aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[75vh] flex-col gap-5 overflow-auto bg-slate-950 p-6 lg:static lg:flex lg:flex-row lg:bg-transparent lg:p-0`}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} prefetch={false} onClick={() => setOpen(false)}
              className="text-sm text-slate-200 hover:text-cyan-300">{label}</Link>
          ))}
        </nav>
        <a href={demo} className="ml-auto rounded-full bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-100 lg:ml-0">
          Request demo
        </a>
        <button type="button" aria-label="Toggle menu" aria-controls="site-menu" aria-expanded={open}
          onClick={() => setOpen(!open)} className="p-2 lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

export default NavigationMenuNew
