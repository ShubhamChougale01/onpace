import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { getTheme, setTheme } from '../lib/theme'
import { renderApp } from './utils'

test('setTheme applies data-theme and persists', () => {
  setTheme('dark')
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(localStorage.getItem('onpace-theme')).toBe('dark')
  expect(getTheme()).toBe('dark')
})

test('setTheme survives blocked localStorage', () => {
  const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
  expect(() => setTheme('dark')).not.toThrow()
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  spy.mockRestore()
})

test('header toggle switches theme', async () => {
  renderApp()
  await userEvent.click(screen.getByRole('button', { name: /switch to dark mode/i }))
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark')
  expect(screen.getByRole('button', { name: /switch to light mode/i })).toHaveAttribute('aria-pressed', 'true')
})

test('cookie choice is stored and banner hides', async () => {
  renderApp()
  await userEvent.click(screen.getByRole('button', { name: 'Accept' }))
  expect(localStorage.getItem('onpace-cookie-consent')).toBe('accepted')
  expect(screen.queryByRole('region', { name: /cookie/i })).toBeNull()
})
