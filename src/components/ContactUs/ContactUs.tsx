import { demo } from "../access"

export function ContactUs() {
  return (
    <section id="contactUs" className="hero-surface px-5 py-20 text-center text-white">
      <h2 className="text-4xl font-semibold">Talk to the Healers team</h2>
      <p className="mx-auto my-5 max-w-lg text-slate-300">
        Request a hospital demo or ask for help with access. Please leave patient information out of your email.
      </p>
      <a href={demo} className="mb-5 inline-block rounded-full bg-cyan-300 px-6 py-3 font-semibold text-slate-950 hover:bg-cyan-100">
        Request a demo
      </a>
      <p><a className="underline" href="mailto:operations@healershealthcare.in">operations@healershealthcare.in</a></p>
    </section>
  )
}
