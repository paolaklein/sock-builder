  export function gcd(a: number, b: number): number {
    while (b !== 0) {
      const remainder = a % b
      a = b
      b = remainder
    }
    return a
  }

  export function lcm(a: number, b: number): number {
    return (a * b) / gcd(a, b)
  }

  export function lcmOf(multiples: number[]): number {
    let result = 1
    for (const m of multiples) {
        result = lcm(result, m)
    }
    return result
    }

  export function nearestValidCounts( target: number, multiple: number ): { below: number | null; above: number } {
    const lower = Math.floor(target / multiple) * multiple
    const above = Math.ceil(target / multiple) * multiple
    const below = lower === 0 ? null : lower
    return { below, above }
  }