import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

const Hero3D = () => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const animationRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Store current mount element for cleanup
    const currentMount = mountRef.current;
    
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true,
      powerPreference: "high-performance"
    });
    
    renderer.setSize(300, 300);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount?.appendChild(renderer.domElement);

    // Create cloud-like geometry
    const cloudGeometry = new THREE.SphereGeometry(1.2, 32, 16);
    
    // Custom shader material for cloud effect
    const cloudMaterial = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color(0xff9900) }, // AWS orange
        color2: { value: new THREE.Color(0x0078d4) }, // Azure blue
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        void main() {
          vUv = uv;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        varying vec2 vUv;
        varying vec3 vPosition;
        
        void main() {
          vec3 color = mix(color1, color2, sin(time * 0.5 + vPosition.y) * 0.5 + 0.5);
          float alpha = 0.3 + 0.2 * sin(time + vPosition.x * 2.0);
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
    });

    const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
    scene.add(cloud);

    // Add wireframe shield
    const shieldGeometry = new THREE.OctahedronGeometry(0.8, 2);
    const shieldMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const shield = new THREE.Mesh(shieldGeometry, shieldMaterial);
    scene.add(shield);

    camera.position.z = 4;

    sceneRef.current = scene;
    rendererRef.current = renderer;

    // Animation loop
    let startTime = Date.now();
    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;

      if (!prefersReducedMotion) {
        cloud.rotation.x = elapsed * 0.3;
        cloud.rotation.y = elapsed * 0.2;
        shield.rotation.x = elapsed * -0.4;
        shield.rotation.y = elapsed * 0.5;
      }

      cloudMaterial.uniforms.time.value = elapsed;
      
      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (currentMount && renderer.domElement) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [prefersReducedMotion]);

  return (
    <div 
      ref={mountRef} 
      className="flex items-center justify-center w-72 h-72 mx-auto"
      aria-hidden="true"
    />
  );
};

export default Hero3D;