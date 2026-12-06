/**
 * GLSL do fundo vivo das páginas de produto: um mar profundo visto de dentro.
 * Faixas de aurora nas cores da marca correm devagar, a luz respira e pontos
 * de luz (plâncton) sobem flutuando. A rolagem desloca as camadas em
 * velocidades diferentes, o que dá profundidade (paralaxe) ao fundo.
 */
export const verticeFundo = /* glsl */ `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`

export const fragmentoFundo = /* glsl */ `#version 300 es
precision mediump float;

uniform vec2 uTela;      // px do canvas
uniform float uTempo;    // s
uniform float uRolagem;  // px rolados na página (CSS)
uniform vec2 uPonteiro;  // -1..1, suavizado
uniform float uCalma;    // 1 = reduzir movimento

out vec4 cor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * ruido(p); p = p * 2.03 + 7.1; a *= 0.5; }
  return v;
}

// Uma faixa de aurora: uma fita ondulante de luz que corre na horizontal.
float faixa(vec2 uv, float altura, float t, float semente) {
  float curva = fbm(vec2(uv.x * 1.3 + t * 0.05 + semente, t * 0.03 + semente)) - 0.5;
  float y = altura + curva * 0.35;
  float d = abs(uv.y - y);
  float corpo = exp(-d * d * 60.0);
  float cortina = fbm(vec2(uv.x * 7.0 + t * 0.12, uv.y * 2.0 + semente)) * 0.7 + 0.3;
  return corpo * cortina;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 uv = frag / uTela;
  float aspecto = uTela.x / uTela.y;
  vec2 q = vec2(uv.x * aspecto, uv.y);
  float t = uTempo * (1.0 - uCalma);
  // Rolagem em telas (altura da janela): camadas distantes andam menos.
  float r = uRolagem / max(uTela.y, 1.0);

  vec3 abismo = vec3(0.008, 0.031, 0.071);
  vec3 profundo = vec3(0.016, 0.071, 0.122);
  vec3 corrente = vec3(0.059, 0.435, 0.525);
  vec3 onda = vec3(0.184, 0.941, 0.871);

  // Base: do profundo (alto) ao abismo (baixo), com a luz que vem de cima.
  vec3 c = mix(abismo, profundo, smoothstep(0.0, 1.0, uv.y) * 0.8);

  // Aurora em duas camadas: a de trás anda menos com a rolagem.
  vec2 p1 = q + vec2(uPonteiro.x * 0.03, r * 0.08);
  vec2 p2 = q + vec2(uPonteiro.x * 0.06, r * 0.18);
  float a1 = faixa(fract(p1 * vec2(0.5, 0.5)) * vec2(2.0, 1.0), 0.62, t, 1.7);
  float a2 = faixa(fract(p2 * vec2(0.45, 0.42) + 0.3) * vec2(2.0, 1.0), 0.4, t * 1.3, 4.2);
  c += corrente * a1 * 0.55;
  c += mix(corrente, onda, 0.55) * a2 * 0.32;

  // Névoa de luz que respira, levemente puxada pelo ponteiro.
  vec2 centro = vec2(0.5 * aspecto + uPonteiro.x * 0.12, 0.78 - uPonteiro.y * 0.06);
  float halo = exp(-length((q - centro) * vec2(0.7, 1.2)) * 2.4);
  c += corrente * halo * (0.22 + 0.06 * sin(t * 0.6));

  // Plâncton: pontos de luz subindo, cada um na sua célula, em duas profundidades.
  for (int camada = 0; camada < 2; camada++) {
    float escala = camada == 0 ? 9.0 : 16.0;
    float vel = camada == 0 ? 0.018 : 0.01;
    float desloca = camada == 0 ? 0.35 : 0.15;
    vec2 g = q * escala + vec2(0.0, t * vel * escala + r * desloca * escala);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash(id + float(camada) * 13.0);
    if (h > 0.62) {
      vec2 o = vec2(hash(id + 1.3), hash(id + 7.9)) - 0.5;
      o.x += sin(t * 0.7 + h * 30.0) * 0.12;
      float d = length(f - o * 0.7);
      float tamanho = camada == 0 ? 0.06 : 0.04;
      float brilho = smoothstep(tamanho, 0.0, d);
      float pisca = 0.55 + 0.45 * sin(t * (1.0 + h * 2.0) + h * 40.0);
      c += onda * brilho * pisca * (camada == 0 ? 0.55 : 0.3);
    }
  }

  // Vinheta: as bordas mergulham no abismo e o texto continua legível.
  float vinheta = smoothstep(1.25, 0.35, length((uv - 0.5) * vec2(1.1, 1.4)));
  c = mix(abismo, c, 0.55 + 0.45 * vinheta);

  cor = vec4(c, 1.0);
}
`
