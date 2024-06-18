import { Environment, OrbitControls } from "@react-three/drei";
import { useMapCreator } from "../hooks/useMapCreator";
import { Terrain } from "./Terrain";

export const Experience = () => {
  /* Create all points (x, y, z) for the terrain */
  const points = useMapCreator();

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
