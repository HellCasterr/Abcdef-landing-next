import { Fingerprint } from "lucide-react"

export default function NftCard() {
  return (
    <div aria-hidden="true" className="flex aspect-[1.65] w-full max-w-sm flex-col justify-between rounded-2xl border border-white/30 bg-gradient-to-tr from-indigo-950 via-sky-900 to-teal-600 p-6 text-white">
      <div className="flex items-start justify-between gap-4">
        <span className="text-lg font-semibold">Healers Healthcare</span>
        <Fingerprint size={42} />
      </div>
      <div>
        <p className="text-sm tracking-wide text-cyan-100">Digital medical ID</p>
        <p className="mt-1 font-mono text-xl">•••• •••• ••••</p>
      </div>
    </div>
  )
}
