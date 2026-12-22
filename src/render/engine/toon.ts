import { ShaderChunk } from 'three'

const RAMP = `
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
  float facing = dot( normal, lightDirection );
  float soft = fwidth( facing ) * 0.5 + 0.015;
  float band = mix( 0.7, 1.0, smoothstep( 0.4 - soft, 0.4 + soft, facing ) );
  float wrap = receiveShadow ? 0.0 : 0.62;
  return vec3( band * mix( wrap, 1.0, smoothstep( -0.01, 0.13, facing ) ) );
}
`

const SOURCE = ShaderChunk.lights_toon_pars_fragment

export function installToonRamp(): void {
  ShaderChunk.gradientmap_pars_fragment = ''
  ShaderChunk.lights_toon_pars_fragment = RAMP + SOURCE
}
