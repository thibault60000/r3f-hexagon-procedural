import { useMemo } from 'react'
import * as THREE from 'three'
import state from '../state'

const UNIT_MULTIPLIER = 0.176

export const useMapCreator = () => {
  const terrain = state((state) => state.terrain)

  const { radius, gap } = terrain

  // Utilise useMemo pour mémoriser les points calculés
  const points = useMemo(() => {
    let pts = [] // Tableau pour stocker les points
    pts.push(new THREE.Vector3()) // Ajoute le point central (origine)

    // Calcule l'unité de distance en fonction de l'écart
    let unit = gap * UNIT_MULTIPLIER

    // Définir l'angle de rotation pour chaque segment d'hexagone (60 degrés)
    let angle = Math.PI / 3
    let axis = new THREE.Vector3(0, 0, 1) // Axe de rotation (autour de l'axe Z)

    // Vecteurs de base pour générer les points
    let axisVector = new THREE.Vector3(0, -unit, 0) // Vecteur pointant vers le bas
    let sideVector = new THREE.Vector3(0, unit, 0).applyAxisAngle(axis, -angle) // Vecteur décalé à 60 degrés

    let tempV3 = new THREE.Vector3() // Vecteur temporaire pour les calculs

    // Boucle pour générer les points sur les segments d'hexagone
    for (let seg = 0; seg < 6; seg++) {
      // Pour chaque segment (6 segments pour un hexagone)
      for (let ax = 1; ax <= radius; ax++) {
        // Pour chaque "anneau" autour du centre
        for (let sd = 0; sd < ax; sd++) {
          // Pour chaque position sur le segment
          tempV3
            .copy(axisVector) // Copie du vecteur de base
            .multiplyScalar(ax) // Multiplie par le facteur de distance
            .addScaledVector(sideVector, sd) // Ajoute le décalage latéral
            .applyAxisAngle(axis, angle * seg) // Applique la rotation pour le segment actuel

          pts.push(new THREE.Vector3().copy(tempV3)) // Ajoute le point au tableau
        }
      }
    }
    return pts // Retourne les points générés
  }, [radius, gap]) // Recalcule les points seulement si le rayon ou l'écart change

  return points // Retourne les points pour être utilisés dans le composant React
}
