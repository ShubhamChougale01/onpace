import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

beforeEach(() => {
  window.scrollTo = vi.fn() as never
  // API is not available in unit tests: components fall back to built-in contact details.
  globalThis.fetch = vi.fn(() => Promise.reject(new Error('offline'))) as never
  localStorage.clear()
  sessionStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})
afterEach(cleanup)
