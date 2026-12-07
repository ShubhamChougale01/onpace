import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from './utils'

const button = () => screen.getByRole('button', { name: /services/i })
const panel = () => document.getElementById(button().getAttribute('aria-controls')!)!

test('mega-menu has 4 + 7 + 8 links and deep-links industries', async () => {
  renderApp()
  await userEvent.click(button())
  expect(button()).toHaveAttribute('aria-expanded', 'true')
  const groups = within(panel()).getAllByRole('region')
  const counts = groups.map((g) => within(g).getAllByRole('listitem').length)
  expect(counts).toEqual([4, 7, 8])
  expect(within(panel()).getByRole('link', { name: 'LTL / FTL' })).toHaveAttribute('href', '/for-your-industry/#ltl-ftl')
})

test('Enter opens, arrows move, Escape closes and returns focus', async () => {
  const user = userEvent.setup()
  renderApp()
  button().focus()
  await user.keyboard('{Enter}')
  expect(button()).toHaveAttribute('aria-expanded', 'true')
  const links = within(panel()).getAllByRole('link')
  links[0].focus()
  await user.keyboard('{ArrowDown}')
  expect(links[1]).toHaveFocus()
  await user.keyboard('{End}')
  expect(links[links.length - 1]).toHaveFocus()
  await user.keyboard('{Escape}')
  expect(button()).toHaveAttribute('aria-expanded', 'false')
  expect(button()).toHaveFocus()
})

test('ArrowDown on the button opens and focuses the first link', async () => {
  const user = userEvent.setup()
  renderApp()
  button().focus()
  await user.keyboard('{ArrowDown}')
  await vi.waitFor(() => expect(within(panel()).getAllByRole('link')[0]).toHaveFocus())
})

test('Tab out of the menu closes it', async () => {
  const user = userEvent.setup()
  renderApp()
  await user.click(button())
  const links = within(panel()).getAllByRole('link')
  links[links.length - 1].focus()
  await user.tab()
  await vi.waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'false'))
})

test('mobile drawer traps focus and closes with Escape', async () => {
  const user = userEvent.setup()
  renderApp()
  const open = screen.getByRole('button', { name: /open menu/i })
  await user.click(open)
  const dialog = screen.getByRole('dialog', { name: /main menu/i })
  expect(dialog).toBeInTheDocument()
  for (let i = 0; i < 40; i++) await user.tab()
  expect(dialog.contains(document.activeElement)).toBe(true)
  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(open).toHaveFocus()
})
