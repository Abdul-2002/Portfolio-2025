import React, { Suspense, useEffect, useRef, useState, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../Loader";
// Use the animated model with duplicate removal
import chamberModel from "../../models/chamber_valorant_3d_model (1).glb";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error in HeroCanvas:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const Avatar = ({ isMobile }) => {
  const group = useRef();
  const { scene, animations } = useGLTF(chamberModel);
  const { actions } = useAnimations(animations, group);
  
  // More aggressive duplicate removal - remove all but the first root child
  const [cleanedScene] = useState(() => {
    const cloned = scene.clone();
    
    // If there are multiple root children, keep only the first one
    if (cloned.children.length > 1) {
      console.log(`Removing ${cloned.children.length - 1} duplicate root children`);
      const firstChild = cloned.children[0];
      // Clear all children and add only the first
      while (cloned.children.length > 0) {
        cloned.remove(cloned.children[0]);
      }
      cloned.add(firstChild);
    }
    
    // Also remove duplicate SkinnedMeshes within the scene
    const skinnedMeshes = [];
    cloned.traverse((child) => {
      if (child.isSkinnedMesh) {
        skinnedMeshes.push(child);
      }
    });
    
    // Keep only the first skinned mesh, remove others
    if (skinnedMeshes.length > 1) {
      console.log(`Removing ${skinnedMeshes.length - 1} duplicate SkinnedMeshes`);
      for (let i = 1; i < skinnedMeshes.length; i++) {
        if (skinnedMeshes[i].parent) {
          skinnedMeshes[i].parent.remove(skinnedMeshes[i]);
        }
      }
    }
    
    return cloned;
  });

  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (actions) {
        const actionNames = Object.keys(actions);
        if (actionNames.length > 0) {
            actions[actionNames[0]].reset().fadeIn(0.5).play();
        }
    }
  }, [actions]);

  useFrame((state) => {
    if (group.current) {
      // Face forward with 180 degree rotation and track mouse
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        Math.PI + (mouse.x * 0.2),
        0.1
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -mouse.y * 0.1, 
        0.1
      );
    }
  });

  return (
    <primitive
      ref={group}
      object={cleanedScene}
      scale={isMobile ? 1.3 : 1.5}
      position={isMobile ? [1, -2.5, 0] : [2.5, -2.0, 0]} // Position on right side
      rotation={[0, Math.PI, 0]}
    />
  );
};

const HeroCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <ErrorBoundary>
      <Canvas
        shadows
        frameloop='always'
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 30 }}
        gl={{ preserveDrawingBuffer: false }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
            enableRotate={false}
          />
          <ambientLight intensity={2} />
          <spotLight
            position={[10, 10, 10]}
            angle={0.15}
            penumbra={1}
            intensity={2}
            castShadow
          />
          <pointLight position={[-10, -10, -10]} intensity={1} />
          <directionalLight position={[0, 10, 5]} intensity={2} />
          
          <Avatar isMobile={isMobile} />
        </Suspense>

        <Preload all />
      </Canvas>
    </ErrorBoundary>
  );
};

export default HeroCanvas;
