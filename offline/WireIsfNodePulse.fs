/*{
  "DESCRIPTION": "Resolume Wire ISF node pulse source for a seamless VJ loop.",
  "CREDIT": "Daily VJ Site",
  "ISFVSN": "2.0",
  "CATEGORIES": ["GENERATOR", "VJ"],
  "INPUTS": [
    { "NAME": "speed", "TYPE": "float", "DEFAULT": 1.0, "MIN": 0.25, "MAX": 2.0 },
    { "NAME": "intensity", "TYPE": "float", "DEFAULT": 0.86, "MIN": 0.0, "MAX": 1.5 },
    { "NAME": "trail", "TYPE": "float", "DEFAULT": 0.42, "MIN": 0.0, "MAX": 1.0 },
    { "NAME": "colorA", "TYPE": "color", "DEFAULT": [0.28, 0.9, 1.0, 1.0] },
    { "NAME": "colorB", "TYPE": "color", "DEFAULT": [1.0, 0.44, 0.27, 1.0] }
  ]
}*/

float ring(vec2 p, float r, float w) {
  return 1.0 - smoothstep(w, w + 0.018, abs(length(p) - r));
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - RENDERSIZE.xy) / min(RENDERSIZE.x, RENDERSIZE.y);
  float phase = mod(TIME * speed, 16.0) / 16.0 * 6.28318530718;
  float field = 0.0;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    vec2 q = uv + vec2(sin(phase + fi) * 0.13, cos(phase * 0.7 + fi) * 0.1);
    field += ring(q, 0.12 + fi * 0.075, 0.012 + fi * 0.002) * (1.0 - fi * 0.055);
  }
  float rays = pow(abs(sin(atan(uv.y, uv.x) * 20.0 + phase * 2.5)), 14.0);
  float core = exp(-length(uv) * 2.9);
  vec3 color = mix(colorA.rgb, colorB.rgb, clamp(field * 0.2 + core, 0.0, 1.0));
  color *= (field * 0.66 + rays * trail + core) * intensity;
  color *= smoothstep(1.5, 0.18, length(uv));
  gl_FragColor = vec4(color, 1.0);
}
