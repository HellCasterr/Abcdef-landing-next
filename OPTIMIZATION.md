# Healers public site

The homepage works without WebGL. It uses native scrolling, local fonts, responsive images and a static medical ID preview. The contact and access links open email drafts addressed to operations@healershealthcare.in. They do not submit or store requests.

## Deployment

Leave NEXT_PUBLIC_HOSPITAL_URL and NEXT_PUBLIC_ANDROID_URL unset to keep the email links. Once the hospital portal and Android listing are available, set each variable to its verified HTTPS destination and rebuild. Check both destinations on a mobile device before release. The existing Prisma migration and deployment configuration is unchanged.

## Local verification

Use a clean checkout with Node and npm. Run the following to build without applying database migrations.

```sh
npm ci --ignore-scripts --legacy-peer-deps
npx prisma generate
npx next build
npm start
```

Check the homepage at mobile and desktop sizes with hardware acceleration disabled. Verify the FAQ and contact anchors, the email links, privacy policy and account deletion navigation. Check the empty social feed, a complete social feed, and slow or blocked external services. Do not use patient data for testing.
