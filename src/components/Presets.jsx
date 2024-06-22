import state from '../state'

export const Presets = ({ setStoreGeneration, setStoreSeed, setStoreTerrain }) => {
  const presets = state((state) => state.presets)

  return (
    <div className="fixed bg-[#292d39] shadow-xl min-w-[200px] top-2 left-2 border-transparent flex flex-col rounded-lg gap-2">
      <div className="px-4 text-center pt-2 pb-0 rounded-lg">
        <h1 className="text-white text-md"> Presets </h1>
      </div>
      <div className="bg-[#181c20] rounded-lg p-4 flex flex-col gap-2 items-start">
        {Object.entries(presets).map(([key, value]) => {
          return (
            <button
              key={key}
              className="bg-transparent text-gray-500 hover:text-white text-sm"
              onClick={() => {
                setStoreSeed({
                  seed: value.seed,
                })
                setStoreTerrain({
                  radius: value.radius || 40,
                  gap: value.gap || 1,
                })
                setStoreGeneration({
                  scale: value.scale,
                  noiseType: value.noiseType,
                  fractalType: value.fractalType,
                  frequency: value.frequency,
                  lacunarity: value.lacunarity,
                  octaves: value.octaves,
                  gain: value.gain,
                  height: value.height,
                })
              }}>
               {value.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
