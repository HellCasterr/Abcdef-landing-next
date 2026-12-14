// Enable direct links at build time once each destination is available again.
const support = "mailto:operations@healershealthcare.in?subject="

export const demo = support + "Hospital%20demo%20request"
export const portal = process.env.NEXT_PUBLIC_HOSPITAL_URL
export const android = process.env.NEXT_PUBLIC_ANDROID_URL
export const hospitalAccess = portal || support + "Hospital%20access%20request"
export const appAccess = android || support + "Android%20app%20availability"
