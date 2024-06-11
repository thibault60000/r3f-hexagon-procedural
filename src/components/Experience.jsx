import { Suspense } from "react";
import { Environment, OrbitControls } from "@react-three/drei";

export const Experience = () => {
  return (
    <>
      <Suspense fallback={null}>
        <group rotation-x={-Math.PI / 2}>
          <mesh>
            <boxGeometry />
            <meshNormalMaterial />
          </mesh>
          {/* TODO : Terrain */}
        </group>

        <Environment preset="sunset" />
        <OrbitControls autoRotate autoRotateSpeed={0.6} enablePan={false} />
      </Suspense>
    </>
  );
};
