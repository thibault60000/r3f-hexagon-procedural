import { Leva, useControls } from "leva";
import state from "../state";

export const Interface = () => {
  const generation = state((state) => state.generation);
  const setGeneration = state((state) => state.setGeneration);
  const setDeepGeneration = state((state) => state.setDeepGeneration);

  const terrain = state((state) => state.terrain);
  const setTerrain = state((state) => state.setTerrain);

  const presets = state((state) => state.presets);

  useControls("Génération", {
    seed: {
      value: generation.seed,
      onChange: (v) => setGeneration("seed", v),
      label: "Seed",
    },
  });

  useControls("Terrain", {
    radius: {
      value: terrain.radius,
      min: 1,
      max: 40,
      step: 1,
      label: "Rayon",
      onChange: (v) => setTerrain("radius", v),
    },
    gap: {
      value: terrain.gap,
      min: 1,
      max: 1.5,
      step: 0.1,
      label: "Espacement",
      onChange: (v) => setTerrain("gap", v),
    },
  });

  useControls(
    "Paramètres",
    () => {
      const res = {};

      Object.keys(generation)
        .filter((k) => k !== "seed")
        .forEach((param) => {
          /* Case for Number */
          if (typeof generation[param] === "number") {
            res[param] = {
              value: generation[param],
              min: 0,
              max: 1,
              onChange: (v) => setGeneration(param, v),
              label: generation[param].label,
            };
          }

          /* Case for Object */
          if (
            typeof generation[param] === "object" &&
            !generation[param].options
          ) {
            res[param] = {
              value: generation[param].value,
              min: generation[param].min,
              max: generation[param].max,
              onChange: (v) => setDeepGeneration(param, v),
              label: generation[param].label,
            };
          }

          /* Case for Object with options */
          if (
            typeof generation[param] === "object" &&
            generation[param].options
          ) {
            res[param] = {
              value: generation[param].value,
              options: generation[param].options,
              onChange: (v) => setDeepGeneration(param, v),
              label: generation[param].label,
            };
          }
        });

      return res;
    },
    [generation, setGeneration]
  );

  return (
    <>
      {/* Leva */}
      <div className="fixed top-2 right-2">
        <Leva fill />
      </div>
      <div
        className="fixed bg-[#292d39] shadow-xl min-w-[200px] top-2 left-2 border-transparent flex flex-col rounded-lg gap-2"
      >
          <div className="px-4 text-center pt-2 pb-0 rounded-lg">
            <h1 className="text-white"> Presets </h1>
          </div>
          <div className="bg-[#181c20] rounded-lg p-4">
            {Object.entries(presets).map(([key, value]) => {
                return (
            
                <button
                  key={key}
                  className="bg-transparent text-gray-500 hover:text-white"
                  onClick={() => {
                    setGeneration("seed", value.seed);
                    setTerrain("radius", value.radius);
                    setTerrain("gap", value.gap);
                    setDeepGeneration("scale", value.scale);
                    setDeepGeneration("noiseType", value.noiseType);
                    setDeepGeneration("fractalType", value.fractalType);
                    setDeepGeneration("frequency", value.frequency);
                    setDeepGeneration("lacunarity", value.lacunarity);
                    setDeepGeneration("octaves", value.octaves);
                    setDeepGeneration("gain", value.gain);
                    setDeepGeneration("height", value.height);
                    Leva.store.set({
                      generation: {
                        seed: value.seed,
                        // Autres propriétés de génération mises à jour
                      },
                      terrain: {
                        radius: value.radius,
                        gap: value.gap,
                      },
                      // Autres panneaux ou sections de Leva que vous mettez à jour
                    });
                  }}
                >
                   {value.label}
                </button>
              )})}
          </div>
      </div>

      {/* Title */}
      <div className="flex absolute top-5 items-center left-1/2 transform -translate-x-1/2 justify-center text-stone-300 font-mono text-center flex-col gap-1">
        <h1 className="text-3xl">Prodecural Terrain Generation</h1>
        <p>Version 1.0.2</p>
        <p className="text-stone-400 text-sm">Seed #{generation.seed}</p>
      </div>

      {/* Legend */}
      <div className="absolute bottom-5 left-5 flex flex-col gap-2">
        <span className="text-stone-500">Work in progress</span>
      </div>
    </>
  );
};
