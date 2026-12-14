import Image from "next/image"
import { android, appAccess } from "../access"

export default function MobileAppSection() {
  return (
    <section id="app" className="panel-surface mx-auto my-16 grid max-w-6xl items-center gap-6 overflow-hidden rounded-2xl px-6 pt-10 text-white sm:px-12 md:grid-cols-2">
      <div className="pb-6">
        <h2 className="text-4xl font-semibold">Healers for Android</h2>
        <p className="my-6 text-lg text-slate-200">
          {android ? "Keep track of appointments and health records on your phone."
            : "Email the Healers team about Android availability and how to access your appointments."}
        </p>
        <a href={appAccess} className="inline-block rounded-full bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-100">
          {android ? "Get it on Google Play" : "Ask about Android access"}
        </a>
      </div>
      <Image src="/phoneImg2.png" alt="Healers mobile app preview" width={1703} height={2032}
        className="mx-auto h-auto w-full max-w-xs" sizes="320px" />
    </section>
  )
}
