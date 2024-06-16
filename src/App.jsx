import { Canvas } from "@react-three/fiber";
import { GizmoHelper, GizmoViewport } from "@react-three/drei";
import { Experience } from "./components/Experience";
import { Interface } from "./components/Interface";
import { Sun } from "./components/Sun";
import * as THREE from "three";
import { Suspense } from "react";

function App() {
  return (
    <>
      <Canvas
        frameloop="always"
        shadows
        gl={{
          antialias: true,
          toneMappingExposure: 1.3,
          outputEncoding: THREE.sRGBEncoding,
        }}
        camera={{ position: [2, 3, 2], fov: 60 }}
      >
        <Suspense fallback={null}>
          <Experience />

          <Sun />

          <GizmoHelper alignment="bottom-right" margin={[80, 80]}>
            <GizmoViewport
              axisColors={["#efb28f", "#9ea667", "#00a9ff"]}
              labelColor="black"
            />
          </GizmoHelper>
        </Suspense>
      </Canvas>
      <Interface />
    </>
  );
}

export default App;
