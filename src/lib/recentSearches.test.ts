import { describe, expect, it } from 'vitest'
import { addRecent, removeRecent } from './recentSearches'

describe('addRecent', () => {
  it('puts the newest city first', () => {
    expect(addRecent(['Almaty'], 'Astana')).toEqual(['Astana', 'Almaty'])
  })

  it('keeps no duplicates, ignoring case', () => {
    expect(addRecent(['Astana', 'Almaty'], 'almaty')).toEqual(['almaty', 'Astana'])
  })

  it('keeps at most five cities', () => {
    const five = ['A', 'B', 'C', 'D', 'E']
    expect(addRecent(five, 'F')).toEqual(['F', 'A', 'B', 'C', 'D'])
  })
})

describe('removeRecent', () => {
  it('removes a city, ignoring case', () => {
    expect(removeRecent(['Astana', 'Almaty'], 'ALMATY')).toEqual(['Astana'])
  })
})
