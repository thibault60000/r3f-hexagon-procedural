import {create} from "zustand"
import {produce} from "immer";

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
          min: 0.01,
          max: 1,
          step: 0.01,
          value: 0.2,
          label: "Fréquence" 
          /* Une petite valeur de scale produira un bruit avec de 
             grandes structures (grands motifs), tandis qu'une 
             grande valeur de scale produira un bruit avec de petites structures (petits motifs). */
        },
        lacunarity: {
          min: 1,
          max: 2,
          value: 1.5,
          label: 'Lacunarité',
          /* Détermine comment la fréquence des octaves augmente. Une valeur plus élevée de lacunarity signifie
             que chaque octave aura des structures plus petites et plus fréquentes*/
        },
        persistance: {
          min: 1,
          max: 3.5,
          step: 0.25,
          value: 0.25,
          label: 'Persistance',
          /* Contrôle comment l'amplitude des octaves diminue. Une valeur plus élevée de persistence 
             signifie que les octaves plus élevées
             (plus petites structures) auront une influence plus forte */
        },
        octaves: {
          min: 1,
          max: 8,
          value: 6,
          label: 'Octaves',
          /* Détermine combien de couches de bruit sont combinées. Chaque octave ajoute plus de détails au bruit. */
        },
        contrast: {
          min: 0,
          max: 20,
          value: 2,
          label: 'Contraste',
          /* Ajuste la différence entre les zones claires et sombres du bruit. 
             Augmenter le contraste rend les valeurs de bruit plus
             extrêmes (les zones hautes plus hautes et les zones basses plus basses). */
        },
        height: {
          min: 0,
          max: 2,
          value: 1,
          label: "Hauteur"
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
        ),
  

    setByKey: (key, value) =>
      set(
        produce((state) => {
          state.general[key] = value;
        })
      )
}))