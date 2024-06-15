import {create} from "zustand"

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

    generation: {
        seed: Math.random(),
        scale: 0.2,
        lacunarity: 2,
        persistance: 0.5,
        octaves: 6,
        contrast: 2,
        height: 1,
    },

    setByKey: (key, value) => set((state) => ({
        colors: {
            ...state.colors,
            [key]: {
                ...state.colors[key],
                value
            }
        }
    }))
}))