import { MathUtils, Vector2 } from "three";
import { useMemo } from "react";
import { FBM } from "three-noise";
import state from "../state";

export default function useThreeNoice(options) {
  const generation = state((state) => state.generation);

  const noise = useMemo(() => {
    const {
      seed: { value: seed },
      lacunarity: { value: lacunarity },
      persistance: { value: persistance },
      octaves: { value: octaves },
      contrast: { value: contrast },
    } = generation;
    

    // Création d'une nouvelle instance de FBM (Fractal Brownian Motion)
    const FMB = new FBM({
      seed,
      lacunarity,
      persistance,
      octaves,
      contrast,
      ...options,
    });

    return FMB;
  }, [options, generation]);

  return (vec3) => {
    // 1. Crée un vecteur 2D avec les coordonnées x et y du vecteur 3D
    const vector2 = new Vector2(vec3.x, vec3.y);

    // 2. Obtient la valeur de bruit pour ce vecteur 2D
    const noiseValue = noise.get2(vector2);

    // 3. Remappe cette valeur de bruit de l'intervalle [-1, 1] à [0, 1]
    const remappedValue = MathUtils.mapLinear(noiseValue, -1, 1, 0, 1);

    // 4. Élève la valeur remappée au carré pour ajuster la distribution
    /**
     * Lorsqu'on élève au carré une valeur comprise entre 0 et 1, les valeurs proches de 0 deviennent encore plus petites et les valeurs
     * proches de 1 restent proches de 1.
     */
    const finalValue = Math.pow(remappedValue, 2);

    // 5. Retourne la valeur finale
    return finalValue;
  };
}
