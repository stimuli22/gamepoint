import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: [
      'lib/services/__tests__/**',
      'lib/repositories/__tests__/**',
    ],
  },
})