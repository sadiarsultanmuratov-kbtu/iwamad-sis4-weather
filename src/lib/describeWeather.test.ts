import { describe, expect, it } from 'vitest'
import { describeWeather } from './describeWeather'

describe('describeWeather', () => {
  it('describes clear sky and clouds', () => {
    expect(describeWeather(0)).toBe('Clear')
    expect(describeWeather(2)).toBe('Partly cloudy')
    expect(describeWeather(3)).toBe('Cloudy')
  })

  it('describes fog, drizzle and rain', () => {
    expect(describeWeather(45)).toBe('Fog')
    expect(describeWeather(53)).toBe('Drizzle')
    expect(describeWeather(63)).toBe('Rain')
    expect(describeWeather(81)).toBe('Rain')
  })

  it('describes snow and thunderstorm', () => {
    expect(describeWeather(73)).toBe('Snow')
    expect(describeWeather(86)).toBe('Snow')
    expect(describeWeather(95)).toBe('Thunderstorm')
  })

  it('returns Unknown for any other code', () => {
    expect(describeWeather(4)).toBe('Unknown')
    expect(describeWeather(100)).toBe('Unknown')
  })
})
