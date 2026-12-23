import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  PlaneGeometry,
  ShaderMaterial,
  Mesh,
  TextureLoader,
  Vector2,
} from 'three'
import { room, glass } from './geometry'

const vertexShader = `
varying vec2 tex;
uniform vec2 drift;
uniform float push;
float box(vec2 p,vec2 center,vec2 size,float feather){
  vec2 d=abs(p-center)-size;
  return 1.0-smoothstep(0.,feather,max(d.x,d.y));
}
void main(){
  tex=uv;
  vec2 p=vec2(uv.x*1672.,(1.-uv.y)*941.);
  float front=smoothstep(640.,910.,p.y);
  float depth=mix(-160.,125.,front);
  depth-=140.*box(p,vec2(1560.,184.),vec2(150.,215.),40.);
  depth=mix(depth,-20.,box(p,vec2(1115.,516.),vec2(105.,168.),28.));
  depth=mix(depth,-27.,box(p,vec2(1474.,620.),vec2(164.,90.),32.));
  depth=mix(depth,-5.,box(p,vec2(304.,395.),vec2(83.,83.),56.));
  depth=mix(depth,0.,box(p,vec2(782.,487.),vec2(204.,180.),40.));
  vec3 pos=position;
  pos.xy*=1.-depth/1400.;
  pos.xy+=drift*depth*.065;
  pos.z=depth*(1.-push*.80);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
}`
const fragmentShader = `
uniform sampler2D photo;
uniform float lamp,strings,clock;
varying vec2 tex;
float fall(vec2 p,vec2 center,vec2 radius){
  vec2 q=(p-center)/radius;
  return exp(-dot(q,q));
}
void main(){
  vec2 p=vec2(tex.x*1672.,(1.-tex.y)*941.);
  vec3 color=texture2D(photo,tex).rgb;
  float pool=fall(p,vec2(335.,624.),vec2(527.,340.));
  vec2 bulb=mat2(.929,.37,-.37,.929)*(p-vec2(311.,432.));
  float shade=1.-smoothstep(.79,1.12,length(bulb/vec2(92.,20.)));
  float influence=clamp(pool*1.35+shade,0.,1.);
  float fairy=fall(p,vec2(841.,67.),vec2(515.,182.));
  color*=mix(vec3(1.),vec3(.28,.36,.52),influence*(1.-lamp));
  color*=1.-shade*.89*(1.-lamp);
  color*=mix(vec3(1.),vec3(.33,.39,.51),min(1.,fairy*1.5)*(1.-strings));
  color+=vec3(.074,.040,.011)*lamp*fall(p,vec2(311.,432.),vec2(152.,127.));
  color+=vec3(.14,.08,.022)*lamp*fall(bulb,vec2(0.),vec2(103.,30.));
  color+=vec3(.017,.052,.085)*fall(p,vec2(782.,471.),vec2(252.,196.));
  color+=vec3(.025,.012,.003)*strings*fairy*(.6+.4*sin(clock*1.3));
  gl_FragColor=vec4(color,1.);
}`
export async function mountRenderer(canvas) {
  const ctx = canvas.getContext('webgl2', { alpha: false, antialias: false })
  if (!ctx) return null
  const renderer = new WebGLRenderer({ canvas, context: ctx, alpha: false })
  const photo = await new TextureLoader().loadAsync('./room/study.webp')
  photo.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  const scene = new Scene(),
    camera = new PerspectiveCamera(45, 1, 10, 3200)
  const uniforms = {
    photo: { value: photo },
    drift: { value: new Vector2() },
    lamp: { value: 1 },
    strings: { value: 1 },
    clock: { value: 0 },
    push: { value: 0 },
  }
  const geometry = new PlaneGeometry(room.w, room.h, 240, 140)
  geometry.translate(room.w / 2 - glass.x, glass.y - room.h / 2, 0)
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
  })
  scene.add(new Mesh(geometry, material))
  let oldW, oldH
  return {
    draw({ scale, left, top }, w, h, dx, dy, zoom, lamp, lights, t) {
      if (w !== oldW || h !== oldH) {
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
        renderer.setSize(w, h, false)
        oldW = w
        oldH = h
      }
      const distance = 1400 * (1 - zoom * 0.8)
      camera.position.set(
        (w / 2 - left) / scale - glass.x,
        glass.y - (h / 2 - top) / scale,
        distance,
      )
      camera.fov = (Math.atan(h / (2 * distance * scale)) * 360) / Math.PI
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      uniforms.drift.value.set(dx * (1 - zoom), dy * (1 - zoom))
      uniforms.push.value = zoom
      uniforms.lamp.value = lamp
      uniforms.strings.value = lights
      uniforms.clock.value = t
      renderer.render(scene, camera)
    },
    dispose() {
      photo.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
