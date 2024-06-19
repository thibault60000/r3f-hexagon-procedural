import { MathUtils, Vector2 } from "three";
import { useMemo } from "react";
import state from "../state";
import FastNoiseLite from "fastnoise-lite";

export default function useThreeNoice(options) {
  const generation = state((state) => state.generation);

  const {
    seed,
    lacunarity: { value: lacunarity },
    frequency: { value: frequency },
    octaves: { value: octaves },
    noiseType: { value: noiseType },
    gain: { value: gain },
    fractalType: { value: fractalType },
  } = generation;
  const noise = useMemo(() => {
    


    let fastNoise = new FastNoiseLite(seed);
    fastNoise.SetSeed(seed)
    fastNoise.SetNoiseType(noiseType);
    fastNoise.SetFrequency(frequency);
    fastNoise.SetFractalOctaves(octaves);
    fastNoise.SetFractalLacunarity(lacunarity);
    fastNoise.SetFractalGain(gain);
    fastNoise.SetFractalType(fractalType)

    // _Seed = 1337;
    // _Frequency = 0.01;
    // _NoiseType = FastNoiseLite.NoiseType.OpenSimplex2;
    // _RotationType3D = FastNoiseLite.RotationType3D.None;
    // _TransformType3D = FastNoiseLite.TransformType3D.DefaultOpenSimplex2;
    // _DomainWarpAmp = 1.0;
    // _FractalType = FastNoiseLite.FractalType.None;
    // _Octaves = 3;
    // _Lacunarity = 2.0;
    // _Gain = 0.5;
    // _WeightedStrength = 0.0;
    // _PingPongStrength = 2.0;
    // _FractalBounding = 1 / 1.75;
    

    return fastNoise;
  }, [options, generation]);

  return (vec3) => {
    const vec2 = new Vector2(vec3.x, vec3.y);

    // 2. Obtient la valeur de bruit pour ce vecteur 2D
    const noiseValue = noise.GetNoise(vec2.x, vec2.y);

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
