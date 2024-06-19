import {create} from "zustand"
import {produce} from "immer";
import FastNoiseLite from "fastnoise-lite";

export default create((set) => ({
    colors: {
      eau: {
        value: 0.21,
        color: "#00a9ff"
      },
      rivage: {
        value: 0.01,
        color: "#ffd68f"
      },
      plage: {
        value: 0.04,
        color: "#efb28f"
      },
      prairie: {
        value: 0.1,
        color: "#9ea667"
      },
      foret: {
        value: 0.29,
        color: "#586647"
      },
      pierre: {
        value: 0.36,
        color: "#656565"
      },
      neige: {
        value: 0.6,
        color: "#9aa7ad"
      }
    },

    terrain: {
      radius: 20,
      gap: 1
    },

    generation: {
        seed: Math.random(),
        scale: {
          min: 10,
          max: 40,
          step: 1,
          value: 20,
          label: 'Échelle du bruit'
        },
        noiseType: {
          label:'Type de bruit',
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
          max: 0.1,
          step: 0.01,
          value: 0.01,
          label: "Fréquence" 
        },
        lacunarity: {
          min: 1,
          max: 2,
          value: 1.5,
          label: 'Lacunarité',
        },
        octaves: {
          min: 1,
          max: 9,
          value: 3,
          label: 'Octaves',
        },
        gain: {
          min: 0,
          max: 1,
          value: 0.5,
          label: 'Gain',
        
        },
        height: {
          min: 0,
          max: 2,
          value: 1,
          label: "Hauteur"
        }
    },

    presets: {
      theWall: {
        label: "The Wall",
        seed: 43,
        radius: 2, 
        gap: 1,
        scale:10,
        noiseType: FastNoiseLite.NoiseType.Cellular,
        fractalType: FastNoiseLite.FractalType.PingPong,
        frequency: 0.01,
        lacunarity: 1.5,
        octaves:1,
        gain: 0,
        height: 2
      }
    },
    
    setGeneration: (key, value) =>
      set(
        produce((state) => {
          state.generation[key] = value;
        })
      ),
      setTerrain: (key, value) =>
        set(
          produce((state) => {
            state.terrain[key] = value;
          })
        ),
    setDeepGeneration: (key, value) =>
        set(
          produce((state) => {
            state.generation[key].value = value;
          })
        )
}))