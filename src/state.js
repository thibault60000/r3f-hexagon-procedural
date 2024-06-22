import { create } from 'zustand'
import { produce } from 'immer'
import FastNoiseLite from 'fastnoise-lite'

export default create((set) => ({
  colors: {
    eau: {
      value: 0.21,
      color: '#00a9ff',
    },
    rivage: {
      value: 0.01,
      color: '#ffd68f',
    },
    plage: {
      value: 0.04,
      color: '#efb28f',
    },
    prairie: {
      value: 0.1,
      color: '#9ea667',
    },
    foret: {
      value: 0.29,
      color: '#586647',
    },
    pierre: {
      value: 0.36,
      color: '#656565',
    },
    neige: {
      value: 0.6,
      color: '#9aa7ad',
    },
  },

  terrain: {
    radius: 40,
    gap: 1,
  },

  lights: {
    hemisphereLightIntensity: {
      value: 1, // default 0.4
      step: 0.05,
      min: 0.05,
      max: 5,
      label: 'Intensité Hemisphère',
    },
    directionalLightIntensity: {
      value: 0.7, // default 2.5
      step: 0.1,
      min: 0.1,
      max: 5,
      label: 'Intensité soleil',
    },
    directionalLight2Intensity: {
      value: 0.3, // default 0.3
      step: 0.1,
      min: 0.1,
      max: 5,
      label: 'Intensité projecteur',
    },
  },

  generation: {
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
  },

  presets: {
    theWall: {
      label: 'Wall',
      seed: 43,
      scale: 6.4,
      noiseType: FastNoiseLite.NoiseType.Cellular,
      fractalType: FastNoiseLite.FractalType.PingPong,
      frequency: 0.01,
      lacunarity: 1,
      octaves: 1,
      gain: 0,
      height: 2.7,
    },
    cellular: {
      label: 'Cellular',
      seed: 40,
      scale: 32,
      noiseType: FastNoiseLite.NoiseType.Cellular,
      fractalType: FastNoiseLite.FractalType.Ridged,
      frequency: 0.03,
      lacunarity: 1,
      octaves: 1,
      gain: 0,
      height: 0.92,
    },
    Montain: {
      label: 'Montain',
      seed: 42,
      scale: 15,
      noiseType: FastNoiseLite.NoiseType.Perlin,
      fractalType: FastNoiseLite.FractalType.FBm,
      frequency: 0.005,
      lacunarity: 2.0,
      octaves: 5,
      gain: 0.5,
      height: 4,
    },
    pingPong: {
      label: 'PingPong',
      seed: 1,
      scale: 15,
      noiseType: FastNoiseLite.NoiseType.Perlin,
      fractalType: FastNoiseLite.FractalType.PingPong,
      frequency: 0.04,
      lacunarity: 1.31,
      octaves: 9,
      gain: 0.47,
      height: 0.78,
    },

    plain: {
      label: 'Plains',
      seed: 67,
      scale: 8,
      noiseType: FastNoiseLite.NoiseType.Perlin,
      fractalType: FastNoiseLite.FractalType.None,
      frequency: 0.02,
      lacunarity: 2.0,
      octaves: 2,
      gain: 0.3,
      height: 1.5,
    },
    river: {
      label: 'River',
      seed: 89,
      scale: 20,
      noiseType: FastNoiseLite.NoiseType.OpenSimplex2,
      fractalType: FastNoiseLite.FractalType.PingPong,
      frequency: 0,
      lacunarity: 2,
      octaves: 3,
      gain: 0.4,
      height: 2.5,
    },
    alpine: {
      label: 'Alpine',
      seed: 58,
      scale: 25,
      noiseType: FastNoiseLite.NoiseType.Perlin,
      fractalType: FastNoiseLite.FractalType.FBm,
      frequency: 0.003,
      lacunarity: 2.1,
      octaves: 6,
      gain: 0.6,
      height: 5,
    },
    volcanic: {
      label: 'Volcanic Terrain',
      seed: 99,
      scale: 18,
      noiseType: FastNoiseLite.NoiseType.Simplex,
      fractalType: FastNoiseLite.FractalType.Ridged,
      frequency: 0.009,
      lacunarity: 2.3,
      octaves: 4,
      gain: 0.6,
      height: 4.5,
    },
    crystalin: {
      label: 'Crystal ',
      seed: 123,
      scale: 27,
      noiseType: FastNoiseLite.NoiseType.Perlin,
      fractalType: FastNoiseLite.FractalType.PingPong,
      frequency: 0.02,
      lacunarity: 1.39,
      octaves: 2.6,
      gain: 0.72,
      height: 1.7,
    },
    volcanic: {
      label: 'Volcanic',
      seed: 78,
      scale: 12,
      noiseType: FastNoiseLite.NoiseType.Perlin,
      fractalType: FastNoiseLite.FractalType.FBm,
      frequency: 0.015,
      lacunarity: 2.1,
      octaves: 3,
      gain: 0.4,
      height: 2.5,
    },
    archipelago: {
      label: 'Archipelago',
      seed: 200,
      scale: 16,
      noiseType: FastNoiseLite.NoiseType.Cellular,
      fractalType: FastNoiseLite.FractalType.Ridged,
      frequency: 0.01,
      lacunarity: 2.0,
      octaves: 4,
      gain: 0.55,
      height: 3.5,
    },
    island: {
      label: 'Island',
      seed: 305,
      scale: 19.7,
      noiseType: FastNoiseLite.NoiseType.Cellular,
      fractalType: FastNoiseLite.FractalType.Ridged,
      frequency: 0.01,
      lacunarity: 1.77,
      octaves: 2.84,
      gain: 0.38,
      height: 5,
    },
  },

  setGeneration: (key, value) =>
    set(
      produce((state) => {
        state.generation[key] = value
      }),
    ),
  setTerrain: (key, value) =>
    set(
      produce((state) => {
        state.terrain[key] = value
      }),
    ),
  setLights: (key, value) =>
    set(
      produce((state) => {
        state.lights[key].value = value
      }),
    ),

  setKey: (key, value) =>
    set(
      produce((state) => {
        state[key] = value
      }),
    ),
  setDeepGeneration: (key, value) =>
    set(
      produce((state) => {
        state.generation[key].value = value
      }),
    ),
}))
