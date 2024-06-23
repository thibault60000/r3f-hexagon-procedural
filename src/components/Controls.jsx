import { Leva, useControls } from 'leva'
import state from '../state'
import { Presets } from './Presets'

export const Controls = () => {
  const generation = state((state) => state.generation)
  const setGeneration = state((state) => state.setGeneration)
  const setDeepGeneration = state((state) => state.setDeepGeneration)

  const terrain = state((state) => state.terrain)
  const setTerrain = state((state) => state.setTerrain)

  const lights = state((state) => state.lights)
  const setLights = state((state) => state.setLights)

  const [_, setStoreSeed] = useControls(
    'Génération',
    () => {
      return {
        seed: {
          value: generation.seed,
          onChange: (v) => setGeneration('seed', v),
          label: 'Seed',
        },
      }
    },

    {
      collapsed: true,
    },
  )

  const [__, setStoreLight] = useControls(
    'Lumières',
    () => {
      const res = {}
      Object.keys(lights).forEach((param) => {
        res[param] = {
          value: lights[param].value,
          min: lights[param].min,
          max: lights[param].max,
          onChange: (v) => setLights(param, v),
          label: lights[param].label,
        }
      })
      return res
    },
    {
      collapsed: true,
    },
  )

  const [___, setStoreTerrain] = useControls('Terrain', () => ({
    radius: {
      value: terrain.radius,
      min: 1,
      max: 100,
      step: 1,
      label: 'Rayon',
      onChange: (v) => setTerrain('radius', v),
    },
    gap: {
      value: terrain.gap,
      min: 1,
      max: 1.5,
      step: 0.1,
      label: 'Espacement',
      onChange: (v) => setTerrain('gap', v),
    },
  }))

  const [____, setStoreGeneration] = useControls(
    'Paramètres',
    () => {
      const res = {}

      Object.keys(generation)
        .filter((k) => k !== 'seed')
        .forEach((param) => {
          /* Case for Number */
          if (typeof generation[param] === 'number') {
            res[param] = {
              value: generation[param],
              min: 0,
              max: 1,
              onChange: (v) => setGeneration(param, v),
              label: generation[param].label,
            }
          }

          /* Case for Object */
          if (typeof generation[param] === 'object' && !generation[param].options) {
            res[param] = {
              value: generation[param].value,
              min: generation[param].min,
              max: generation[param].max,
              onChange: (v) => setDeepGeneration(param, v),
              label: generation[param].label,
            }
          }

          /* Case for Object with options */
          if (typeof generation[param] === 'object' && generation[param].options) {
            res[param] = {
              value: generation[param].value,
              options: generation[param].options,
              onChange: (v) => setDeepGeneration(param, v),
              label: generation[param].label,
            }
          }
        })

      return res
    },
    [generation, setGeneration],
  )

  return (
    <div className="fixed top-2 right-2">
      <Leva fill />
      <Presets setStoreGeneration={setStoreGeneration} setStoreSeed={setStoreSeed} setStoreTerrain={setStoreTerrain} />
    </div>
  )
}
