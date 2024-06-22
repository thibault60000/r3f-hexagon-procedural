import { useRef } from 'react'
import state from '../state'

export const Sun = () => {
  const ref = useRef()

  const lights = state((state) => state.lights)
  const { hemisphereLightIntensity, directionalLightIntensity, directionalLight2Intensity } = lights

  return (
    <group>
      <hemisphereLight
        args={[
          'white', // sky color
          'darkslategrey', // groundColor
          hemisphereLightIntensity.value, // intensity
        ]}
      />
      <directionalLight
        ref={ref}
        castShadow
        position={[-5, 3, -5]}
        intensity={directionalLightIntensity.value}
        shadowBias={-0.0002}
        color="orange"
      />
    </group>
  )
}
