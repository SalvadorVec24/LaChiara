/**
 * El pote del pedido, en 3D (WebGL2). Cada sabor es una porción del círculo: al sumar uno cae una cucharada,
 * se aplasta y las porciones se reacomodan en partes iguales. Sólo dibuja mientras algo se mueve.
 */
import type { Look } from "./tub-flavors";

export type TubFlavor = Look & { id: number };
export type TubScene = { set(flavors: TubFlavor[], scale: number, still: boolean): void; resize(): void; dispose(): void };

const MAX = 6; // 4 sabores más los que se están yendo

const VERTEX = `#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.,0,1);}`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 R; uniform float Z, level; uniform int n;
uniform vec4 wedge[${MAX}];   // ángulo medio, medio ancho, semilla, altura extra
uniform vec4 ball[${MAX}];    // cucharada que cae: centro y radio
uniform vec3 base[${MAX}], ripple[${MAX}], bits[${MAX}];
uniform vec3 mixins[${MAX}];  // veta, trozos, escamas
uniform sampler2D noise, logo;
const float PI=3.14159265, H=1.22, T=.085;
vec4 N(vec2 p){return textureLod(noise,p,0.);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float wall(float y){return mix(.84,1.08,clamp(y/H,0.,1.));}

float tub(vec3 p){
  float r=length(p.xz), w=wall(p.y);
  float outer=smax((r-w)*.98,abs(p.y-H*.5)-H*.5,.10);
  float hole=smax((r-w+T)*.98,T-p.y,.12);
  return smax(outer,-hole,.055);
}
// porción a la que pertenece un punto y distancia a la más cercana
int slot(vec2 p,out float edge){
  vec2 q=p+.055*sin(p.yx*4.2+vec2(1.,2.6))+.018*sin(p.yx*9.+.7);
  float a=atan(q.y,q.x), r=length(q), best=1e3; int id=0;
  for(int i=0;i<n;i++){
    float d=abs(mod(a-wedge[i].x+PI,2.*PI)-PI)-wedge[i].y;
    if(d<best){best=d;id=i;}
  }
  float w=max(wedge[id].y,.01); // se aplana hacia el medio de la porción: ahí no queda un quiebre
  edge=n<2?1.:r*sin(min(w*sin(clamp(-best/w,0.,1.)*PI*.5),1.5));
  edge=max(edge,0.);
  return id;
}
vec2 flake(vec2 p,int i){ // trozos: máscara y relieve
  float f=mixins[i].z; p=rot(wedge[i].z*2.)*p*mix(5.2,6.8,f)+wedge[i].z*7.;
  p+=(N(p*.03).xy-.5)*1.5; vec2 c=floor(p); vec4 h=textureLod(noise,(c*37.+.5)/256.,0.);
  h=fract(h*vec4(17.3,23.1,31.7,41.9)); vec2 q=rot(h.x*6.28)*(fract(p)-.5-(h.yz-.5)*.30);
  float d=mix(length(q*vec2(1.,1.25))-.17-.09*h.y,max(abs(q.x)-.30*(.5+h.y),abs(q.y)-.055-.05*h.z),f);
  d+=(N(p*.09).z-.5)*.10; float m=step(.34,h.w)*smoothstep(.03,-.03,d);
  return vec2(m,m*mix(.030,.020,f));
}
// pliegues de espátula: arcos anchos, de lomo redondo, que se recuestan uno sobre otro. Sin ruido fino, que lo vuelve seco
float relief(vec2 p,int i){
  float s=wedge[i].z; vec2 q=rot(s*2.4)*p;
  vec2 w=vec2(sin(q.y*2.3+s*3.1),sin(q.x*2.7+s*1.7+sin(q.y*1.9)));
  float u=length(q+w*.19-vec2(1.5,.35))*2.55+.20*w.y+s;
  u+=.085*sin(u*2.*PI);
  float v=sin(u*PI), fold=sqrt(v*v+.030);
  float soft=sin(q.x*3.1+w.y*1.3+s)*sin(q.y*2.6+w.x+s*2.);
  float comb=sin(u*2.*PI*4.+w.x*2.)*smoothstep(.25,.8,fold)*(.5+.5*sin(q.x*3.7+q.y*2.9+s)); // estrías finas que deja la espátula
  return .150*(fold-.62)*(.80+.30*w.x)+.050*soft+.0042*comb;
}
float ice(vec2 p,out int id,out float edge){
  float r=length(p); id=slot(p,edge);
  float y=mix(T-.12,H-.13,level), full=smoothstep(.0,.7,level);
  float seam=1.-smoothstep(0.,.22,edge);
  float h=y+full*(.17*(1.-r*r*.95)+wedge[id].w*smoothstep(0.,.3,edge)*(1.-r*.7));
  h+=relief(p,id)*mix(.45,1.,1.-seam)*(1.-.85*smoothstep(.62,.98,r))*(.35+.65*full)-.105*seam*seam*full;
  h-=.17*smoothstep(.62,1.,r)*full*(.85+.25*sin(p.x*4.+p.y*3.)); // baja contra la pared
  return h;
}
vec2 cream(vec3 p){ // distancia y sabor
  float r=length(p.xz), inside=r-wall(p.y)+T-.012; int id; float e, d;
  if(level<.005) d=1e3; else {
    float bound=p.y-(H+.42);
    d=bound>.12?bound:max((p.y-ice(p.xz,id,e))*.42,inside);
  }
  for(int i=0;i<n;i++) if(ball[i].w>0.){
    vec3 q=p-ball[i].xyz; float b=length(q*vec3(1,1.12,1))-ball[i].w;
    if(b<.2) b+=.030*sin(q.y*17.+3.*sin(q.x*4.+wedge[i].z))+.025*sin(q.x*6.+q.z*5.);
    if(p.y<H) b=max(b,inside);
    b*=.7; if(b<d) id=i; d=smin(d,b,.10);
  }
  return vec2(d,float(id));
}
float map(vec3 p){return min(tub(p),cream(p).x);}
float shade(vec3 p,vec3 l){float t=.03,k=1.;for(int i=0;i<16;i++){float d=map(p+l*t);k=min(k,7.*d/t+.05);t+=clamp(d*1.4,.03,.16);if(k<.02||t>1.6)break;}k=clamp(k,0.,1.);return k*k*(3.-2.*k);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/min(R.x,R.y*.98)/Z;
  const float A=.70; vec3 f=vec3(0,-sin(A),-cos(A)), up=vec3(0,cos(A),-sin(A));
  vec3 ro=vec3(0,.60,0)-f*9., rd=normalize(f+(uv.x*vec3(1,0,0)+uv.y*up)*.278);
  // sombra sobre la mesa
  float g=-ro.y/rd.y; vec2 s=(ro+rd*g).xz-vec2(.10,.04); float sh=.34*smoothstep(1.28,.66,length(s*vec2(.93,1.)))*smoothstep(0.,R.y*.09,gl_FragCoord.y)*smoothstep(R.x,R.x*.93,gl_FragCoord.x);
  o=vec4(vec3(.24,.03,.12)*sh,sh);
  // cilindro que contiene todo: fuera de él no hace falta buscar
  float qa=dot(rd.xz,rd.xz),qb=dot(ro.xz,rd.xz),qc=dot(ro.xz,ro.xz)-1.30,disc=qb*qb-qa*qc; if(disc<0.)return;
  float t=(-qb-sqrt(disc))/qa, end=(-qb+sqrt(disc))/qa; vec3 p; bool hit=false; float px=.0012;
  for(int i=0;i<130;i++){p=ro+rd*t;float d=map(p);if(d<px){hit=true;break;}t+=d*.9;if(t>end||p.y<-.02)break;}
  if(!hit)return;
  vec3 l=normalize(vec3(-.52,.86,.34)); vec2 c=cream(p); bool isCream=c.x<tub(p); vec3 col;
  float eps=isCream?.007:.003; vec2 e=vec2(eps,-eps);
  vec3 nn=normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));
  float k=shade(p+nn*.012,l);
  float ao=clamp(.30+map(p+nn*.05)/.05*.34+map(p+nn*.16)/.16*.42,0.,1.);
  if(isCream){
    int i=int(c.y+.5); vec2 q=p.xz;
    nn=normalize(nn+vec3(N(q*.9).w-.5,0,N(q*.9+.37).w-.5)*.13); // grano apenas visible, del frío
    float tone=N(q*.33+wedge[i].z).y; vec3 b=lin(base[i]);
    float spec=.24;
    if(mixins[i].x>.5){vec2 w=rot(wedge[i].z)*q; float z=wedge[i].z, v=abs(sin(w.y*3.3+1.3*sin(w.x*2.1+z)+.5*sin(w.x*4.7)+z)); float m=smoothstep(.24,.13,v+.16*smoothstep(-.2,-.9,sin(w.x*2.7+w.y*1.9+z*2.))); b=mix(b,lin(ripple[i]),m*.92); spec+=.35*m;}
    if(mixins[i].y>.5){vec2 m=flake(q,i); vec2 dx=flake(q+vec2(.008,0),i),dz=flake(q+vec2(0,.008),i); nn=normalize(nn-vec3(dx.y-m.y,0,dz.y-m.y)/.008*.45); b=mix(b,lin(bits[i])*(.8+.5*tone),m.x); spec+=.12*m.x;}
    b*=.96+.08*tone; float nl=dot(nn,l), wrap=clamp((nl+.45)/1.45,0.,1.); // la luz se mete en la crema
    vec3 deep=b*mix(b/(max(max(b.r,b.g),b.b)+.001),vec3(1),.45); b=mix(deep,b,smoothstep(.05,.70,ao));
    col=b*(wrap*mix(.62,1.,k)*vec3(1.04,1.,.95)*1.02+(.55+.45*nn.y)*(.25+.75*ao)*vec3(.46,.45,.48));
    vec3 h=normalize(l-rd); col+=spec*(.42*pow(max(dot(nn,h),0.),34.)+.22*pow(max(dot(nn,h),0.),7.))*k*ao;
  } else {
    float nl=max(dot(nn,l),0.); vec3 b=vec3(.90,.885,.89);
    float r=length(p.xz); bool outside=r>wall(p.y)-T*.5&&p.y<H-.05;
    if(outside&&p.z>0.){vec2 w=vec2(atan(p.x,p.z)*.98/1.16,(p.y-.55)/.462)+.5; if(all(greaterThan(w,vec2(0)))&&all(lessThan(w,vec2(1)))){vec4 m=textureLod(logo,vec2(w.x,1.-w.y),max(0.,log2(1024.*2.9/(min(R.x,R.y)*Z))-.6)); b=mix(b,lin(m.rgb/max(m.a,.01)),m.a);}}
    // la luz que rebota en el helado tiñe apenas el borde de adentro
    col=b*(nl*mix(.35,1.,k)*.58+(.60+.40*nn.y)*(.35+.65*ao)*vec3(.46,.44,.46)+.44*max(nn.z,0.)+.07*max(-nn.x,0.));
    if(!outside&&level>.3){float e2;int i=slot(p.xz*.8,e2);col*=mix(vec3(1),base[i],.16*smoothstep(H,H-.12,p.y));}
  }
  o=vec4(pow(clamp(col,0.,1.),vec3(1./2.2)),1)*smoothstep(R.y,R.y*.93,gl_FragCoord.y); // la cucharada entra sin corte
}`;

/** Ruido suave que se repite sin cortes, con cuatro canales distintos. */
function noisePixels(size: number) {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const out = new Float32Array(size * size * 4);
  [6, 9, 26, 48].forEach((cells, channel) => {
    const sum = new Float32Array(size * size);
    let total = 0;
    for (let octave = 0, c = cells, amp = 1; octave < 4 && c < size; octave++, c *= 2, amp *= channel < 2 ? 0.36 : 0.45) {
      const grid = Float32Array.from({ length: c * c }, random);
      total += amp;
      for (let y = 0; y < size; y++) {
        const v = (y / size) * c, y0 = Math.floor(v), fy = v - y0, sy = fy * fy * (3 - 2 * fy);
        for (let x = 0; x < size; x++) {
          const u = (x / size) * c, x0 = Math.floor(u), fx = u - x0, sx = fx * fx * (3 - 2 * fx);
          const a = grid[y0 * c + x0], b = grid[y0 * c + ((x0 + 1) % c)];
          const d = grid[((y0 + 1) % c) * c + x0], e = grid[((y0 + 1) % c) * c + ((x0 + 1) % c)];
          sum[y * size + x] += amp * ((a + (b - a) * sx) * (1 - sy) + (d + (e - d) * sx) * sy);
        }
      }
    }
    for (let i = 0; i < sum.length; i++) out[i * 4 + channel] = Math.max(0, Math.min(1, (sum[i] / total - 0.5) * 1.7 + 0.5));
  });
  return out;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

type Slice = { flavor: TubFlavor; w: number; from: number; to: number; at: number; drop: boolean };

const FALL = 380, SPREAD = 950, LEAVE = 520;
const ease = (t: number) => 1 - (1 - t) ** 3;

export function createTub(canvas: HTMLCanvasElement, logoSvg: string): TubScene | null {
  const context = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!context) return null;
  const gl: WebGL2RenderingContext = context;
  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let slices: Slice[] = [];
  let zoom = 0.9, zoomTo = 0.9, frame = 0, last = 0, slow = 0, quality = 1, disposed = false;

  function setup() {
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (!gl.isContextLost()) console.error(gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join("\n"));
      return false;
    }
    gl.useProgram(program);
    uniforms = Object.fromEntries(["R", "Z", "level", "n", "wedge", "ball", "base", "ripple", "bits", "mixins", "noise", "logo"].map((k) => [k, gl.getUniformLocation(program, k)]));
    gl.uniform1i(uniforms.noise, 0);
    gl.uniform1i(uniforms.logo, 1);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 256, 256, 0, gl.RGBA, gl.FLOAT, noisePixels(256));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    loadLogo();
    return true;
  }

  function loadLogo() {
    const image = new Image();
    image.onload = () => {
      if (disposed || gl.isContextLost()) return;
      const sheet = document.createElement("canvas");
      sheet.width = 1024;
      sheet.height = 408;
      sheet.getContext("2d")!.drawImage(image, 0, 0, 1024, 408);
      gl.activeTexture(gl.TEXTURE1);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      wake();
    };
    // Firefox necesita ancho y alto en el SVG para poder dibujarlo.
    image.src = `data:image/svg+xml,${encodeURIComponent(logoSvg.replace("<svg ", '<svg width="1024" height="408" '))}`;
  }

  function draw(now: number, moving: boolean) {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    const density = moving ? Math.min(window.devicePixelRatio, 1.5) * quality : 2;
    const width = Math.round(box.width * density), height = Math.round(box.height * density);
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; }

    const sum = slices.reduce((s, x) => s + x.w, 0);
    const wedge = new Float32Array(MAX * 4), ball = new Float32Array(MAX * 4), mixins = new Float32Array(MAX * 3);
    const colors = { base: new Float32Array(MAX * 3), ripple: new Float32Array(MAX * 3), bits: new Float32Array(MAX * 3) };
    const level = Math.min(1, sum);
    let angle = 1.25; // con dos sabores el corte queda casi de frente y se ven bien los dos
    slices.slice(0, MAX).forEach((s, i) => {
      const half = sum ? (s.w / sum) * Math.PI : 0, middle = angle + half;
      angle += half * 2;
      const age = now - s.at, fresh = s.drop && s.to > 0;
      const settle = fresh ? Math.max(0, Math.min(1, (age - FALL) / SPREAD)) : 1;
      wedge.set([middle, half, (s.flavor.id * 0.618) % 1 * 5 + 0.3, fresh && settle > 0 ? 0.16 * Math.sin(settle * Math.PI) * (1 - settle) : 0], i * 4);
      if (fresh && settle < 0.6) {
        const fall = Math.min(1, age / FALL), floor = 0.12 + level * 0.95 + 0.14, sink = settle / 0.6;
        const reach = slices.length > 1 ? 0.46 : 0.12;
        ball.set([Math.cos(middle) * reach, floor + (1 - fall * fall) * 2.4 - sink * 0.62, Math.sin(middle) * reach, 0.42], i * 4);
      }
      colors.base.set(rgb(s.flavor.color), i * 3);
      if (s.flavor.ripple) colors.ripple.set(rgb(s.flavor.ripple), i * 3);
      if (s.flavor.bits) colors.bits.set(rgb(s.flavor.bits), i * 3);
      mixins.set([s.flavor.ripple ? 1 : 0, s.flavor.bits ? 1 : 0, s.flavor.flakes ? 1 : 0], i * 3);
    });
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uniforms.R, width, height);
    gl.uniform1f(uniforms.Z, zoom);
    gl.uniform1f(uniforms.level, level);
    gl.uniform1i(uniforms.n, Math.min(slices.length, MAX));
    gl.uniform4fv(uniforms.wedge, wedge);
    gl.uniform4fv(uniforms.ball, ball);
    gl.uniform3fv(uniforms.mixins, mixins);
    for (const [k, v] of Object.entries(colors)) gl.uniform3fv(uniforms[k], v);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function step(now: number) {
    frame = 0;
    if (disposed || gl.isContextLost()) return;
    let moving = false;
    for (const s of slices) {
      const age = now - s.at - (s.drop && s.to > 0 ? FALL : 0), t = Math.max(0, Math.min(1, age / (s.to ? SPREAD : LEAVE)));
      s.w = s.from + (s.to - s.from) * ease(t);
      if (t < 1) moving = true;
    }
    slices = slices.filter((s) => s.to > 0 || s.w > 0.001);
    if (Math.abs(zoomTo - zoom) > 0.001) { zoom += (zoomTo - zoom) * 0.16; moving = true; } else zoom = zoomTo;
    // En equipos lentos baja la resolución mientras se mueve; quieto siempre queda nítido.
    if (moving && last && now - last > 30 && ++slow > 4 && quality > 0.5) { quality *= 0.75; slow = 0; }
    last = moving ? now : 0;
    draw(now, moving);
    if (moving) frame = requestAnimationFrame(step);
  }
  const wake = () => { if (!frame) frame = requestAnimationFrame(step); };

  const lost = (e: Event) => e.preventDefault();
  const restored = () => { if (setup()) wake(); };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);
  if (!setup()) return null;

  return {
    set(flavors, scale, still) {
      const now = performance.now();
      zoomTo = scale;
      if (still) {
        zoom = scale;
        slices = flavors.map((flavor) => ({ flavor, w: 1, from: 1, to: 1, at: 0, drop: false }));
        return wake();
      }
      for (const s of slices) {
        const stays = flavors.some((f) => f.id === s.flavor.id);
        if (stays !== s.to > 0) Object.assign(s, { from: s.w, to: stays ? 1 : 0, at: now, drop: false });
      }
      let wait = 0;
      for (const flavor of flavors) {
        if (slices.some((s) => s.flavor.id === flavor.id)) continue;
        slices.push({ flavor, w: 0, from: 0, to: 1, at: now + wait, drop: true });
        wait += 420; // si llegan varios juntos, caen de a uno
      }
      wake();
    },
    resize: wake,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    },
  };
}
