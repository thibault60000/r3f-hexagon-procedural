import state from '../state'
import { Controls } from './Controls'
import { Presets } from './Presets'

export const Interface = () => {
  const generation = state((state) => state.generation)

  return (
    <>
      <Controls />
      <Presets />

      {/* Title */}
      <div className="flex absolute top-5 items-center left-1/2 transform -translate-x-1/2 justify-center text-stone-300 font-mono text-center flex-col gap-1">
        <h1 className="text-3xl">Prodecural Terrain Generation</h1>
        <p>Version 1.0.3</p>
        <p className="text-stone-400 text-sm">Seed #{generation.seed}</p>
      </div>

      {/* Legend */}
      <div className="absolute bottom-5 left-5 flex flex-col gap-2">
        <span className="text-stone-500">Work in progress</span>
      </div>
    </>
  )
}
