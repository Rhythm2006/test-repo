import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import FloatingElements from './FloatingElements';

const FluidShader = {
    uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uColor1: { value: new THREE.Color('#ffffff') },
        uColor2: { value: new THREE.Color('#ffe6f0') },
        uColor3: { value: new THREE.Color('#e6f2ff') },
    },
    vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
    fragmentShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;
    varying vec2 vUv;

    // Simplex noise function (simplified for brevity)
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 st = vUv;
      
      // Mouse interaction
      float dist = distance(st, uMouse);
      float interaction = smoothstep(0.5, 0.0, dist);
      
      // Fluid movement
      float time = uTime * 0.2;
      float noise1 = snoise(st * 3.0 + time);
      float noise2 = snoise(st * 6.0 - time * 0.5);
      
      // Mix colors based on noise and mouse
      vec3 color = mix(uColor1, uColor2, noise1 * 0.5 + 0.5);
      color = mix(color, uColor3, noise2 * 0.5 + 0.5);
      
      // Add mouse ripple effect (subtle)
      color += vec3(0.1) * interaction * sin(dist * 20.0 - uTime * 2.0);

      gl_FragColor = vec4(color, 1.0);
    }
  `
};

const FluidPlane = () => {
    const mesh = useRef();
    const { viewport, mouse } = useThree();

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(0, 0) },
            uResolution: { value: new THREE.Vector2(viewport.width, viewport.height) },
            uColor1: { value: new THREE.Color('#ffffff') },
            uColor2: { value: new THREE.Color('#ffe6f0') },
            uColor3: { value: new THREE.Color('#e6f2ff') },
        }),
        [viewport]
    );

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
            // Smooth mouse interpolation could be added here
            mesh.current.material.uniforms.uMouse.value.set(
                (state.mouse.x + 1) / 2,
                (state.mouse.y + 1) / 2
            );
        }
    });

    return (
        <mesh ref={mesh} scale={[viewport.width, viewport.height, 1]}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <shaderMaterial
                uniforms={uniforms}
                vertexShader={FluidShader.vertexShader}
                fragmentShader={FluidShader.fragmentShader}
            />
        </mesh>
    );
};



const FluidBackground = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            pointerEvents: 'none'
        }}>
            <Canvas camera={{ position: [0, 0, 5] }}>
                <FluidPlane />
                <FloatingElements />
            </Canvas>
        </div>
    );
};

export default FluidBackground;
