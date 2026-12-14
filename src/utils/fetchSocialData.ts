// Both the social cards and videos mount on the same page. Share the pending
// request only, so later visits still see updates.
let pending: ReturnType<typeof readSocialData> | undefined

async function readSocialData() {
  const response = await fetch("/api/social-data")
  if (!response.ok) throw new Error("Failed to fetch social data")
  return response.json()
}

export function fetchSocialData() {
  if (!pending) {
    pending = readSocialData().catch(() => null).finally(() => { pending = undefined })
  }
  return pending
}
