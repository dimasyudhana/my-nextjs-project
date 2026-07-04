import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('does NOT call onSearch when input is < 2 characters', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchBar onSearch={onSearch} />)

    const input = screen.getByRole('searchbox')
    await user.type(input, 'a')
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('does NOT call onSearch when input is exactly 1 character', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchBar onSearch={onSearch} />)

    const input = screen.getByRole('searchbox')
    await user.type(input, 'x')
    expect(onSearch).not.toHaveBeenCalled()
  })

  it('calls onSearch when input reaches 2 characters', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchBar onSearch={onSearch} />)

    const input = screen.getByRole('searchbox')
    await user.type(input, 'ab')
    expect(onSearch).toHaveBeenCalledWith('ab')
  })

  it('calls onSearch on each keystroke once input is >= 2 characters', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<SearchBar onSearch={onSearch} />)

    const input = screen.getByRole('searchbox')
    await user.type(input, 'hello')
    // Called for 'he', 'hel', 'hell', 'hello' — 4 times (not for 'h')
    expect(onSearch).toHaveBeenCalledTimes(4)
    expect(onSearch).toHaveBeenLastCalledWith('hello')
  })

  it('renders an accessible search input with a label', () => {
    render(<SearchBar />)
    // By aria-label or associated label
    expect(screen.getByRole('searchbox')).toBeInTheDocument()
  })
})
