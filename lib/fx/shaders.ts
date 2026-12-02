/**
 * GLSL (WebGL1) source for the background liquid.
 * Written for MedHire; the look is inspired by flowing liquid-satin backgrounds, not ported
 * from any site.
 */

const COMMON = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`

/**
 * Liquid satin: a domain-warped value-noise height field, shaded with a moving light so the
 * folds catch a soft sheen. The cursor pushes the surface (liquify) and adds a grainy glow.
 * Output luminance is clamped (uLum) so text on top always keeps its contrast.
 */
export const LIQUID_FRAG = `${COMMON}
uniform vec2 uMouse;      // 0..1, y up
uniform float uMouseOn;   // 0..1
uniform float uReveal;    // 0..1 intro
uniform float uSeed;
uniform vec3 uC0, uC1, uC2, uC3, uGlow;
uniform vec2 uLum;        // min, max linear luminance
uniform float uGrain;
uniform float uScale;

float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 u=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);
}
const mat2 R=mat2(1.6,1.2,-1.2,1.6);
float fbm4(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=R*p;a*=.5;}return v;}
float fbm5(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=R*p;a*=.5;}return v;}

void main(){
  vec2 uv=gl_FragCoord.xy/uRes;
  float asp=uRes.x/uRes.y;
  vec2 p=vec2(uv.x*asp,uv.y)*uScale+uSeed;
  vec2 m=vec2(uMouse.x*asp,uMouse.y)*uScale+uSeed;

  // liquify: swirl + push the surface away from the cursor
  vec2 d=p-m;
  float fall=exp(-dot(d,d)*2.2)*uMouseOn;
  float a=fall*1.1;
  p=m+mat2(cos(a),-sin(a),sin(a),cos(a))*d*(1.+fall*.35);

  float t=uTime*.055;
  vec2 q=vec2(fbm4(p+vec2(0.,t)),fbm4(p+vec2(5.2,1.3)-t*.8));
  vec2 r=vec2(fbm4(p+3.2*q+vec2(1.7,9.2)+t*.6),fbm4(p+3.2*q+vec2(8.3,2.8)-t*.45));
  vec2 pp=p+3.*r;
  float h=fbm5(pp);
  float e=.012;
  float hx=fbm5(pp+vec2(e,0.)),hy=fbm5(pp+vec2(0.,e));
  vec3 n=normalize(vec3((h-hx)/e*.55,(h-hy)/e*.55,1.));
  vec3 L=normalize(vec3(cos(t*.9)*.6-.25,.55+sin(t*.7)*.2,.7));
  float diff=clamp(dot(n,L),0.,1.);
  float spec=pow(clamp(dot(reflect(-L,n),vec3(0.,0.,1.)),0.,1.),22.);

  float k=smoothstep(.2,.85,h+.3*length(q)-.15);
  vec3 col=mix(uC0,uC1,k);
  col=mix(col,uC2,smoothstep(.45,1.,diff)*.55);
  col+=uC3*spec*.6;
  col+=uGlow*exp(-dot(d,d)*7.)*uMouseOn;

  // soft vignette toward the edges keeps the composition calm
  vec2 c=uv-.5;
  col=mix(col,uC0,smoothstep(.35,.95,dot(c,c)*2.)*.35);
  col=mix(uC0,col,uReveal);

  // film grain
  col+=(hash(gl_FragCoord.xy+fract(uTime*7.3)*vec2(97.,57.))-.5)*uGrain;

  // contrast guard: keep linear luminance inside [uLum.x, uLum.y]
  vec3 lin=pow(max(col,0.),vec3(2.2));
  float Y=dot(lin,vec3(.2126,.7152,.0722));
  if(Y>uLum.y) lin*=uLum.y/Y;
  if(Y<uLum.x) lin=mix(lin,vec3(1.),(uLum.x-Y)/(1.-Y));
  gl_FragColor=vec4(pow(lin,vec3(1./2.2)),1.);
}
`
