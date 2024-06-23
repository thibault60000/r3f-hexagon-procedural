import { useRef, useEffect } from 'react'
import state from '../state'
import { DirectionalLightHelper, Color } from 'three'
import { extend, useThree } from '@react-three/fiber'

extend({ DirectionalLightHelper })

export const Sun = () => {
  const dirLight = useRef(null)
  const lights = state((state) => state.lights)
  const {
    hemisphereLightIntensity,
    directionalLightPosition,
    directionalLightColor,
    directionalLightIntensity,
    directionalLight2Intensity,
    directionalLightRotation,
    directionalLightHelper,
  } = lights

  const { scene } = useThree()

  let helper

  useEffect(() => {
    if (directionalLightHelper?.value && dirLight.current) {
      helper = new DirectionalLightHelper(dirLight.current, 2, new Color('#00a9ff'))
      scene.add(helper)
    }
    return () => {
      if (helper) {
        scene.remove(helper)
      }
    }
  }, [directionalLightHelper, dirLight, scene])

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
        ref={dirLight}
        position={directionalLightPosition.value}
        rotation={directionalLightRotation.value}
        intensity={directionalLightIntensity.value}
        shadowBias={-0.0002}
        color={directionalLightColor.value}
      />
      <directionalLight
        position={[1, 1, 1]} //
        intensity={directionalLight2Intensity.value}
      />
    </group>
  )
}
