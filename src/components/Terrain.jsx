import * as THREE from "three";
import { useCallback, useEffect, useRef } from "react";
import { useSpring } from "@react-spring/three";

import useColor from "../hooks/useColor";
import state from "../state";
import useThreeNoice from "../hooks/useThreeNoise";
import { Hexagon } from "./Hexagon";

const tempV4 = new THREE.Object3D();

export const Terrain = ({ points }) => {
  // Récupère les différents states
  const colors = state((state) => state.colors);
  const generation = state((state) => state.generation);

  // Définit les hooks avec la valeur de l'eau
  let noise = useThreeNoice(colors["eau"].value);
  let ref = useRef();
  let color = useColor(colors["eau"].value);

  const generate = useCallback(
    (scale) => {
      if (ref.current) {
        /* Focus le InstancedMesh */
        let mesh = ref.current;

        points.forEach((point, index) => {
          // Copie la position du point dans tempV4
          tempV4.position.copy(point);
          tempV4.scale.setScalar(0.01); // Définit une échelle de base

          // Applique l'échelle donnée en argument
          if (scale) {
            tempV4.scale.multiplyScalar(scale);
          }

          // Met à jour la matrice de transformation de tempV4
          tempV4.updateMatrix();

          // Clone la position, l'échelle selon la génération
          let position = tempV4.position
            .clone()
            .multiplyScalar(generation.scale);

          // Calcule le bruit de Perlin pour le point
          let height = noise(position) * generation.height;

          // Calcule la couleur en fonction de la hauteur
          const c = color(height);

          // Si la hauteur est en dessous du niveau de l'eau, ajuste-la
          if (height <= colors["eau"].value) height = colors["eau"].value;

          // Ajuste l'échelle en Z en fonction de la hauteur
          tempV4.scale.z *= 40 * height;

          // Met à jour la matrice de transformation avec la nouvelle échelle en Z
          tempV4.updateMatrix();

          // Applique la matrice transformée à l'instance correspondante
          mesh.setMatrixAt(index, tempV4.matrix);

          // Définit la couleur de l'instance
          mesh.setColorAt(index, c);
        });

        // Marque les matrices et les couleurs pour mise à jour
        mesh.instanceMatrix.needsUpdate = true;
        mesh.instanceColor.needsUpdate = true;
      }
    },
    [points, noise, colors, color, generation]
  );

  const { scale } = useSpring({
    scale: 1,
    onChange: ({ value: { scale } }) => {
      generate(scale);
    },
  });

  useEffect(() => {
    scale.start({ from: 0, to: 1 });
  }, []);

  useEffect(() => {
    generate();
  }, [generate]);

  return (
    <group>
      <instancedMesh
        castShadow
        receiveShadow
        ref={ref}
        args={[null, null, points?.length]}
      >
        <Hexagon />
        <meshPhongMaterial
          shadowSide={THREE.FrontSide}
          side={THREE.FrontSide}
        />
      </instancedMesh>
    </group>
  );
};
