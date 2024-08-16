import { create } from 'zustand'
import { produce } from 'immer'
import lights from './states/lights'
import generation from './states/generation'
import presets from './states/presets'
import colors from './states/colors'

export default create((set) => ({
  terrain: {
    radius: 40,
    gap: 1,
  },

  models: {
    grass: true,
  },

  colors,
  lights,
  generation,
  presets,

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
