import { Environment, OrbitControls } from "@react-three/drei";
import { Suspense } from "react";
import { useControls } from "leva";

import { useMapCreator } from "../hooks/useMapCreator";
import { Terrain } from "./Terrain";

export const Experience = () => {
  const { radius, gap } = useControls("Terrain", {
    radius: { value: 10, min: 1, max: 30, step: 1, label: "Rayon" },
    gap: { value: 1, min: 1, max: 1.5, step: 0.1, label: "Espacement" },
  });

  /* Create all points (x, y, z) for the terrain */
  const points = useMapCreator(radius, gap);

  return (
    <>
      {/* Terrain */}
      <group rotation-x={-Math.PI / 2}>
        <Terrain points={points} />
      </group>

      {/* Environment */}
      <Environment preset="sunset" />

      {/* Controls */}
      <OrbitControls autoRotate autoRotateSpeed={0.1} enablePan={false} />
    </>
  );
};
