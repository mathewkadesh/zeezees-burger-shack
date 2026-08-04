import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    // The project drive stores AppleDouble sidecar files (e.g. "._hours.test.ts")
    // alongside every real file — exclude them explicitly.
    include: ['src/**/[!._]*.test.ts'],
  },
})
