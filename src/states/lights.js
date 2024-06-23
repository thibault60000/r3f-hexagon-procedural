export default {
  hemisphereLightIntensity: {
    value: 1, // default 0.4
    step: 0.05,
    min: 0.05,
    max: 5,
    label: 'Intensité Hemisphère',
  },

  directionalLightIntensity: {
    value: 0.7, // default 2.5
    step: 0.1,
    min: 0.1,
    max: 5,
    label: 'Intensité soleil',
  },
  directionalLightRotation: {
    value: [0, 0, 0],
    label: 'Rotation Soleil',
  },
  directionalLightPosition: {
    value: [-5, 3, -5],
    label: 'Position Soleil',
  },
  directionalLightColor: {
    value: 'orange',
    label: 'Couleur Soleil',
  },
  directionalLightHelper: {
    value: false,
    label: 'Aide de position du Soleil',
  },
  directionalLight2Intensity: {
    value: 0.5, // default 0.3
    step: 0.1,
    min: 0.1,
    max: 5,
    label: 'Intensité projecteur',
  },
}
