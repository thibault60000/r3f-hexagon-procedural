import { Suspense } from "react";
import { Environment, OrbitControls } from "@react-three/drei";
import { useMapCreator } from "../hooks/useMapCreator";
import { Terrain } from "./Terrain";
import { useControls } from "leva";

export const Experience = () => {
  const { radius, gap } = useControls("Terrain", {
    radius: { value: 10, min: 1, max: 30, step: 1, label: "Rayon" },
    gap: { value: 0.6, min: 0, max: 2, step: 0.1 },
  });

  const points = useMapCreator(radius, gap);

  console.log(points);

  return (
    <Suspense fallback={null}>
      <group rotation-x={-Math.PI / 2}>
        <Terrain points={points} />
      </group>

      <Environment preset="sunset" />
      <OrbitControls autoRotate autoRotateSpeed={0.1} enablePan={false} />
    </Suspense>
  );
};
