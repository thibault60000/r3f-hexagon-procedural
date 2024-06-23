import FastNoiseLite from 'fastnoise-lite'
export default {
  seed: Math.random(),
  scale: {
    min: 1,
    max: 40,
    step: 1,
    value: 20,
    label: 'Échelle du bruit',
  },
  noiseType: {
    label: 'Type de bruit',
    options: [
      FastNoiseLite.NoiseType.OpenSimplex2,
      FastNoiseLite.NoiseType.OpenSimplex2S,
      FastNoiseLite.NoiseType.Cellular,
      FastNoiseLite.NoiseType.Perlin,
      FastNoiseLite.NoiseType.ValueCubic,
      FastNoiseLite.NoiseType.Value,
    ],
    value: FastNoiseLite.NoiseType.OpenSimplex2,
  },
  fractalType: {
    label: 'Type de fractale',
    value: FastNoiseLite.FractalType.FBm,
    options: [
      FastNoiseLite.FractalType.None,
      FastNoiseLite.FractalType.FBm,
      FastNoiseLite.FractalType.Ridged,
      FastNoiseLite.FractalType.PingPong,
      FastNoiseLite.FractalType.DomainWarpProgressive,
      FastNoiseLite.FractalType.DomainWarpIndependent,
    ],
  },
  frequency: {
    min: 0.001,
    max: 0.5,
    step: 0.01,
    value: 0.01,
    label: 'Fréquence',
  },
  lacunarity: {
    min: 1,
    max: 2,
    value: 5,
    label: 'Lacunarité',
  },
  octaves: {
    min: 1,
    max: 9,
    value: 3,
    step: 1,
    label: 'Octaves',
  },
  gain: {
    min: 0,
    max: 2,
    value: 0.5,
    label: 'Gain',
  },
  height: {
    min: 0,
    max: 10,
    value: 1,
    label: 'Hauteur',
  },
}
