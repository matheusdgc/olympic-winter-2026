import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface GLSLHillsProps {
  width?: string
  height?: string
  cameraZ?: number
  planeSize?: number
  speed?: number
  color?: [number, number, number]
  opacity?: number
}

const GLSLHills = ({
  width = '100vw',
  height = '100vh',
  cameraZ = 125,
  planeSize = 256,
  speed = 0.5,
  color = [0.55, 0.80, 1.0],
  opacity = 1.0,
}: GLSLHillsProps) => {
  const canvasRef    = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const [r, g, b] = color

    const vertexShader = [
      '#define GLSLIFY 1',
      'attribute vec3 position;',
      'uniform mat4 projectionMatrix;',
      'uniform mat4 modelViewMatrix;',
      'uniform float time;',
      'varying vec3 vPosition;',
      'mat4 rotateMatrixX(float radian){',
      '  return mat4(1.0,0.0,0.0,0.0,0.0,cos(radian),-sin(radian),0.0,0.0,sin(radian),cos(radian),0.0,0.0,0.0,0.0,1.0);',
      '}',
      'vec3 mod289v3(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}',
      'vec4 mod289v4(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}',
      'vec4 permute(vec4 x){return mod289v4(((x*34.0)+1.0)*x);}',
      'vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}',
      'vec3 fade(vec3 t){return t*t*t*(t*(t*6.0-15.0)+10.0);}',
      'float cnoise(vec3 P){',
      '  vec3 Pi0=floor(P);vec3 Pi1=Pi0+vec3(1.0);',
      '  Pi0=mod289v3(Pi0);Pi1=mod289v3(Pi1);',
      '  vec3 Pf0=fract(P);vec3 Pf1=Pf0-vec3(1.0);',
      '  vec4 ix=vec4(Pi0.x,Pi1.x,Pi0.x,Pi1.x);',
      '  vec4 iy=vec4(Pi0.yy,Pi1.yy);',
      '  vec4 iz0=Pi0.zzzz;vec4 iz1=Pi1.zzzz;',
      '  vec4 ixy=permute(permute(ix)+iy);',
      '  vec4 ixy0=permute(ixy+iz0);vec4 ixy1=permute(ixy+iz1);',
      '  vec4 gx0=ixy0*(1.0/7.0);vec4 gy0=fract(floor(gx0)*(1.0/7.0))-0.5;',
      '  gx0=fract(gx0);vec4 gz0=vec4(0.5)-abs(gx0)-abs(gy0);',
      '  vec4 sz0=step(gz0,vec4(0.0));',
      '  gx0-=sz0*(step(0.0,gx0)-0.5);gy0-=sz0*(step(0.0,gy0)-0.5);',
      '  vec4 gx1=ixy1*(1.0/7.0);vec4 gy1=fract(floor(gx1)*(1.0/7.0))-0.5;',
      '  gx1=fract(gx1);vec4 gz1=vec4(0.5)-abs(gx1)-abs(gy1);',
      '  vec4 sz1=step(gz1,vec4(0.0));',
      '  gx1-=sz1*(step(0.0,gx1)-0.5);gy1-=sz1*(step(0.0,gy1)-0.5);',
      '  vec3 g000=vec3(gx0.x,gy0.x,gz0.x);vec3 g100=vec3(gx0.y,gy0.y,gz0.y);',
      '  vec3 g010=vec3(gx0.z,gy0.z,gz0.z);vec3 g110=vec3(gx0.w,gy0.w,gz0.w);',
      '  vec3 g001=vec3(gx1.x,gy1.x,gz1.x);vec3 g101=vec3(gx1.y,gy1.y,gz1.y);',
      '  vec3 g011=vec3(gx1.z,gy1.z,gz1.z);vec3 g111=vec3(gx1.w,gy1.w,gz1.w);',
      '  vec4 n0=taylorInvSqrt(vec4(dot(g000,g000),dot(g010,g010),dot(g100,g100),dot(g110,g110)));',
      '  g000*=n0.x;g010*=n0.y;g100*=n0.z;g110*=n0.w;',
      '  vec4 n1=taylorInvSqrt(vec4(dot(g001,g001),dot(g011,g011),dot(g101,g101),dot(g111,g111)));',
      '  g001*=n1.x;g011*=n1.y;g101*=n1.z;g111*=n1.w;',
      '  float n000=dot(g000,Pf0);float n100=dot(g100,vec3(Pf1.x,Pf0.yz));',
      '  float n010=dot(g010,vec3(Pf0.x,Pf1.y,Pf0.z));float n110=dot(g110,vec3(Pf1.xy,Pf0.z));',
      '  float n001=dot(g001,vec3(Pf0.xy,Pf1.z));float n101=dot(g101,vec3(Pf1.x,Pf0.y,Pf1.z));',
      '  float n011=dot(g011,vec3(Pf0.x,Pf1.yz));float n111=dot(g111,Pf1);',
      '  vec3 fxyz=fade(Pf0);',
      '  vec4 nz=mix(vec4(n000,n100,n010,n110),vec4(n001,n101,n011,n111),fxyz.z);',
      '  vec2 nyz=mix(nz.xy,nz.zw,fxyz.y);',
      '  return 2.2*mix(nyz.x,nyz.y,fxyz.x);',
      '}',
      'void main(void){',
      '  vec3 up=(rotateMatrixX(radians(90.0))*vec4(position,1.0)).xyz;',
      '  float s=sin(radians(up.x/128.0*90.0));',
      '  vec3 np=up+vec3(0.0,0.0,time*-30.0);',
      '  float n1=cnoise(np*0.08);float n2=cnoise(np*0.06);float n3=cnoise(np*0.4);',
      '  vec3 lp=up+vec3(0.0,n1*s*8.0+n2*s*8.0+n3*(abs(s)*2.0+0.5)+pow(s,2.0)*40.0,0.0);',
      '  vPosition=lp;',
      '  gl_Position=projectionMatrix*modelViewMatrix*vec4(lp,1.0);',
      '}',
    ].join('\n')

    const fragmentShader = [
      'precision highp float;',
      '#define GLSLIFY 1',
      'varying vec3 vPosition;',
      'uniform vec3 uHillColor;',
      'uniform float uOpacity;',
      'void main(void){',
      '  float alpha=(96.0-length(vPosition))/256.0*uOpacity;',
      '  gl_FragColor=vec4(uHillColor,alpha);',
      '}',
    ].join('\n')

    class Plane {
      uniforms: Record<string, { type: string; value: number | THREE.Vector3 }>
      mesh: THREE.Mesh
      time: number

      constructor() {
        this.uniforms = {
          time:       { type: 'f',  value: 0 },
          uHillColor: { type: 'v3', value: new THREE.Vector3(r, g, b) },
          uOpacity:   { type: 'f',  value: opacity },
        }
        this.mesh = this.createMesh()
        this.time = speed
      }

      createMesh() {
        return new THREE.Mesh(
          new THREE.PlaneGeometry(planeSize, planeSize, planeSize, planeSize),
          new THREE.RawShaderMaterial({
            uniforms: this.uniforms,
            vertexShader,
            fragmentShader,
            transparent: true,
          })
        )
      }

      render(delta: number) {
        (this.uniforms.time.value as number) += delta * this.time
      }
    }

    if (!canvasRef.current) return

    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: false })
    const scene    = new THREE.Scene()
    const camera   = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 10000)
    const clock    = new THREE.Clock()
    const plane    = new Plane()

    const resize = () => {
      if (!canvasRef.current) return
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    let animId: number
    const renderLoop = () => {
      plane.render(clock.getDelta())
      renderer.render(scene, camera)
      animId = requestAnimationFrame(renderLoop)
    }

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    camera.position.set(0, 16, cameraZ)
    camera.lookAt(new THREE.Vector3(0, 28, 0))
    scene.add(plane.mesh)
    window.addEventListener('resize', resize)
    renderLoop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      renderer.dispose()
    }
  }, [cameraZ, planeSize, speed, color, opacity])

  return (
    <div ref={containerRef} style={{ position: 'relative', width, height }}>
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 1 }}
      />
    </div>
  )
}

export { GLSLHills }
