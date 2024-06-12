import state from "../state";
import useThreeNoice from "../hooks/useThreeNoise";
import { useCallback, useEffect, useRef } from "react";

const tempV4 = new THREE.Object3D();

export const Terrain = ({ points }) => {
  // Récupère les différents states
  const colors = state((state) => state.colors);
  const eauValue = colors.eau.value;
  const generation = state((state) => state.generation);

  // Définit les hooks avec la valeur de l'eau
  const noise = useThreeNoice(eauValue);
  const color = useColor(colorValue);

  const ref = useRef();

  const generate = useCallback(
    (scale) => {
      if (ref.current) {
        const mesh = ref.current;

        points.forEach((point, i) => {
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
          const position = tempV4.position
            .clone()
            .multiplyScalar(generation.Scale);

          // Calcule le bruit de Perlin pour le point
          let height = noise(position) * generation.height;

          // Calcule la couleur en fonction de la hauteur
          const color = color(height);

          // Si la hauteur est en dessous du niveau de l'eau, ajuste-la
          if (height <= colors.eau.value) bruit = eauValue;

          // Ajuste l'échelle en Z en fonction de la hauteur
          tempV4.scale.z *= 40 * bruit;

          // Met à jour la matrice de transformation avec la nouvelle échelle en Z
          tempV4.updateMatrix();

          // Applique la matrice transformée à l'instance correspondante
          mesh.setMatrixAt(i, tempV4.matrix);

          // Définit la couleur de l'instance
          mesh.setColorAt(i, color);
        });

        // Marque les matrices et les couleurs pour mise à jour
        mesh.instanceMatrix.needsUpdate = true;
        mesh.instanceColor.needsUpdate = true;
      }
    },
    [points, generation, colors, noise, color]
  );

  useEffect(() => {
    generate();
  }, [generate]);

  return <group></group>;
};
