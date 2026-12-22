import { Color, Matrix3, Vector3 } from 'three'
import { LIGHT } from '../palette'

const IN = new Matrix3().set(0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777)
const OUT = new Matrix3().set(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602)
const IN_BACK = IN.clone().invert()
const OUT_BACK = OUT.clone().invert()
const v = new Vector3()

function fit(x: number): number {
  return (x * (x + 0.0245786) - 0.000090537) / (x * (0.983729 * x + 0.432951) + 0.238081)
}

function unfit(y: number): number {
  const a = 1 - 0.983729 * y
  const b = 0.0245786 - 0.432951 * y
  const c = -0.000090537 - 0.238081 * y
  return (-b + Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a)
}

export function tone(color: Color, exposure: number = LIGHT.exposure): Color {
  v.set(color.r, color.g, color.b).multiplyScalar(exposure / 0.6).applyMatrix3(IN)
  v.set(fit(v.x), fit(v.y), fit(v.z)).applyMatrix3(OUT)
  const clip = (x: number): number => Math.min(1, Math.max(0, x))
  return color.setRGB(clip(v.x), clip(v.y), clip(v.z))
}

export function untone(color: Color, exposure: number = LIGHT.exposure): Color {
  v.set(color.r, color.g, color.b).applyMatrix3(OUT_BACK)
  const lim = (x: number): number => Math.min(0.995, Math.max(0, x))
  v.set(unfit(lim(v.x)), unfit(lim(v.y)), unfit(lim(v.z))).applyMatrix3(IN_BACK)
  v.multiplyScalar(0.6 / exposure)
  return color.setRGB(Math.max(0, v.x), Math.max(0, v.y), Math.max(0, v.z))
}
