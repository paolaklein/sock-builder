  import { describe, expect, it } from 'vitest'
  import { gcd, lcm, lcmOf, nearestValidCounts } from './stitchCount'

  describe('gcd', () => {
    it('finds the greatest common divisor', () => {
      expect(gcd(6, 8)).toBe(2)
      expect(gcd(7, 5)).toBe(1)
    })
  })

  describe('lcm', () => {
    it('matches the spec example for a 6-stitch repeat plus a star toe', () => {
      expect(lcm(6, 8)).toBe(24)
    })
  })

  describe('lcmOf', () => {
    it('combines every active constraint', () => {
      expect(lcmOf([4, 8, 6])).toBe(24)
    })

    it('treats no constraints as any count being valid', () => {
      expect(lcmOf([])).toBe(1)
    })
  })

  describe('nearestValidCounts', () => {
    it('finds the counts either side of the target', () => {
      expect(nearestValidCounts(64, 6)).toEqual({ below: 60, above: 66 })
    })

    it('returns the target on both sides when it is already valid', () => {
      expect(nearestValidCounts(64, 8)).toEqual({ below: 64, above: 64 })
    })

    it('has nothing below when the target is smaller than one repeat', () => {
      expect(nearestValidCounts(5, 24)).toEqual({ below: null, above: 24 })
    })
  })