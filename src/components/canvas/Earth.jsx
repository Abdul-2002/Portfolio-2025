import React, { Suspense, Component } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, Sphere, MeshDistortMaterial } from "@react-three/drei";

import CanvasLoader from "../Loader";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error in EarthCanvas:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const Earth = () => {
  // Using a simple sphere instead of loading a GLTF to ensure it works without external assets
  return (
    <Sphere args={[1, 100, 200]} scale={2.5}>
        <MeshDistortMaterial
            color="#4c1d95"
            attach="material"
            distort={0.3}
            speed={1.5}
        />
    </Sphere>
  );
};

const EarthCanvas = () => {
  return (
    <ErrorBoundary>
      <Canvas
        shadows
        frameloop='demand'
        dpr={[1, 2]}
        camera={{
          fov: 45,
          near: 0.1,
          far: 200,
          position: [-4, 3, 6],
        }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            autoRotate
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Earth />

          <Preload all />
        </Suspense>
      </Canvas>
    </ErrorBoundary>
  );
};

export default EarthCanvas;
