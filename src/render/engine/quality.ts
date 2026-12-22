export interface Quality {
  readonly label: 'haute' | 'moyenne' | 'sobre' | 'minimale'
  readonly maxDpr: number
  readonly samples: number
  readonly aoSlices: number
  readonly aoSteps: number
  readonly bloomLevels: number
  readonly reflections: boolean
  readonly shadowSize: number
  readonly shadowEvery: number
}

export const TIERS: readonly Quality[] = [
  { label: 'haute', maxDpr: 2, samples: 4, aoSlices: 3, aoSteps: 4, bloomLevels: 4, reflections: true, shadowSize: 2048, shadowEvery: 1 },
  { label: 'moyenne', maxDpr: 1.75, samples: 2, aoSlices: 2, aoSteps: 3, bloomLevels: 4, reflections: true, shadowSize: 1024, shadowEvery: 1 },
  { label: 'sobre', maxDpr: 1.5, samples: 2, aoSlices: 0, aoSteps: 0, bloomLevels: 3, reflections: false, shadowSize: 1024, shadowEvery: 2 },
  { label: 'minimale', maxDpr: 1, samples: 0, aoSlices: 0, aoSteps: 0, bloomLevels: 0, reflections: false, shadowSize: 1024, shadowEvery: 3 },
]

export function firstTier(coarse: boolean): number {
  return coarse ? 1 : 0
}

export function tierNamed(name: string | null): number | null {
  const i = TIERS.findIndex((t) => t.label === name)
  return i < 0 ? null : i
}

export class Governor {
  static readonly WINDOW = 60
  static readonly WINDOW_MS = 3000
  static readonly SLOW_MS = 24
  static readonly HITCH_MS = 250
  static readonly WARMUP_MS = 4000
  static readonly STRIKES = 3
  static readonly GAIN = 0.9
  static readonly SLACK = 1.3

  private tier: number
  private settled: boolean
  private start: number
  private readonly times: number[] = []
  private spent = 0
  private strikes = 0
  private quietMs = 0
  private startPace = 0
  private limit = Governor.SLOW_MS

  constructor(tier: number, pinned = false) {
    this.tier = tier
    this.start = tier
    this.settled = pinned
  }

  get current(): number {
    return this.tier
  }

  feed(ms: number): boolean {
    if (this.settled || !(ms > 0)) return false
    const pace = Math.min(ms, Governor.HITCH_MS)
    if (this.quietMs < Governor.WARMUP_MS) {
      this.quietMs += pace
      return false
    }
    this.times.push(pace)
    this.spent += pace
    if (this.times.length < Governor.WINDOW && this.spent < Governor.WINDOW_MS) return false
    const median = this.times.sort((a, b) => a - b)[this.times.length >> 1]!
    this.times.length = 0
    this.spent = 0
    if (median <= this.limit) {
      this.strikes = 0
      this.start = this.tier
      this.startPace = 0
      return false
    }
    if (++this.strikes < Governor.STRIKES) return false
    this.strikes = 0
    this.quietMs = 0
    return this.step(median)
  }

  private step(pace: number): boolean {
    if (this.startPace === 0) this.startPace = pace
    if (this.tier < TIERS.length - 1) {
      this.tier++
      return true
    }
    if (pace < this.startPace * Governor.GAIN) {
      this.settled = true
      return false
    }
    this.limit = Math.max(this.startPace, pace) * Governor.SLACK
    this.startPace = 0
    const moved = this.tier !== this.start
    this.tier = this.start
    return moved
  }
}
