import Image from "next/image"
import { appAccess, android, hospitalAccess, portal } from "../access"

export default function Hero() {
  return (
    <section id="hero" className="hero-surface text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 pb-10 pt-28 text-center sm:px-10 lg:min-h-[80svh] lg:grid-cols-2 lg:py-32 lg:text-left">
        <div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Appointments and patient records <span className="text-cyan-300">in one place.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-slate-300 lg:ml-0">
            Healers helps hospital teams schedule visits, review patient histories and track inventory.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a className="rounded-full bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-100" href={hospitalAccess}>
              {portal ? "Hospital login" : "Request hospital access"}
            </a>
            <a className="rounded-full border border-slate-500 px-5 py-3 font-medium hover:border-cyan-300" href={appAccess}>
              {android ? "Download Android app" : "Ask about the app"}
            </a>
          </div>
        </div>
        <Image src="/dark-room.png" alt="Illustration of a hospital consultation room"
          width={1522} height={834} priority sizes="(min-width: 1024px) 580px, 92vw"
          className="mx-auto h-auto w-full max-w-xl" />
      </div>
    </section>
  )
}
