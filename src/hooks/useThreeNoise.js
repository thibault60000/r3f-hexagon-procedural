import { useMemo } from "react";
import state from "../state";
import { FBM } from "three-noise";
import { MathUtils, Vector2 } from "three";

export default function useThreeNoice(options) {
    const generation = state((state) => state.generation);

    const noise = useMemo(() => {
        const {seed, lacunarity, persistance } = generation
        
        // Création d'une nouvelle instance de FBM (Fractal Brownian Motion)
        const FMB = new FBM({
            seed,
            lacunarity: lacunarity *4,
            persistance: persistance * 0.5,
            ...options
        })

        return FMB
    }, [options, generation])

    console.log("NOISE", noise);

    return (vec3) => {
        // 1. Crée un vecteur 2D avec les coordonnées x et y du vecteur 3D
        const vector2 = new Vector2(vec3.x, vec3.y);
    
        // 2. Obtient la valeur de bruit pour ce vecteur 2D
        const noiseValue = noise.get2(vector2);
    
        // 3. Remappe cette valeur de bruit de l'intervalle [-1, 1] à [0, 1]
        const remappedValue = MathUtils.mapLinear(noiseValue, -1, 1, 0, 1);
    
        // 4. Élève la valeur remappée au carré pour ajuster la distribution
        const finalValue = Math.pow(remappedValue, 2);
    
        // 5. Retourne la valeur finale
        return finalValue;
      };

}