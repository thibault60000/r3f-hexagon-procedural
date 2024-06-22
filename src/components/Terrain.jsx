import * as THREE from 'three'
import { useCallback, useEffect, useRef } from 'react'
import { useSpring } from '@react-spring/three'
import state from '../state'
import useColor from '../hooks/useColor'
import useThreeNoice from '../hooks/useThreeNoise'
import { useGLTF } from '@react-three/drei'
import { Hexagon } from './Hexagon'

const useGlbModelForHexagon = false

const tempV4 = new THREE.Object3D()

export const Terrain = ({ points }) => {
  // Récupère les différents states
  const colors = state((state) => state.colors)
  const generation = state((state) => state.generation)

  // Définit les hooks avec la valeur de l'eau
  let noise = useThreeNoice(colors['eau'].value)
  let ref = useRef()
  let color = useColor(colors['eau'].value)

  const generate = useCallback(
    (scale) => {
      if (ref.current) {
        /* Focus le InstancedMesh */
        let mesh = ref.current

        points.forEach((point, index) => {
          // Copie la position du point dans tempV4
          tempV4.position.copy(point)

          if (useGlbModelForHexagon) {
            //tempV4.scale.setScalar(0.01); // Définit une échelle de base
            tempV4.rotation.x = Math.PI / 2

            // Rotate Y to 45deg
            tempV4.rotation.y = Math.PI / 2
            tempV4.scale.setScalar(0.1) // Définit une échelle de base
          } else {
            tempV4.scale.setScalar(0.01) // Définit une échelle de base
          }

          // Applique l'échelle donnée en argument
          if (scale) {
            tempV4.scale.multiplyScalar(scale)
          }

          mesh.setColorAt(index, new THREE.Color(0x000000))

          // Met à jour la matrice de transformation de tempV4
          tempV4.updateMatrix()

          // Clone la position, l'échelle selon la génération
          let position = tempV4.position.clone().multiplyScalar(generation.scale.value)

          // Calcule le bruit de Perlin pour le point
          let height = noise(position) * generation.height.value

          // Calcule la couleur en fonction de la hauteur
          const c = color(height)

          // Si la hauteur est en dessous du niveau de l'eau, ajuste-la
          if (height <= colors['eau'].value) height = colors['eau'].value

          if (useGlbModelForHexagon) {
            // Ajuste l'échelle en Y en fonction de la hauteur
            const originalScaleY = tempV4.scale.y
            tempV4.scale.y *= 20 * height

            // Ajuste la position en Y pour compenser l'échelle
            tempV4.position.z += (tempV4.scale.y - originalScaleY) * 0.5
          } else {
            // Ajuste l'échelle en Z en fonction de la hauteur
            tempV4.scale.z *= 20 * height
          }

          // Met à jour la matrice de transformation avec la nouvelle échelle en Z
          tempV4.updateMatrix()

          // Applique la matrice transformée à l'instance correspondante
          mesh.setMatrixAt(index, tempV4.matrix)

          // Définit la couleur de l'instance
          mesh.setColorAt(index, c)
        })

        // Marque les matrices et les couleurs pour mise à jour
        mesh.instanceMatrix.needsUpdate = true
        mesh.instanceColor.needsUpdate = true
      }
    },
    [points, noise, colors, color, generation],
  )

  const { scale } = useSpring({
    scale: 1,
    onChange: ({ value: { scale } }) => {
      generate(scale)
    },
  })

  useEffect(() => {
    scale.start({ from: 0, to: 1 })
  }, [])

  useEffect(() => {
    generate()
  }, [generate])

  const { nodes, materials } = useGLTF('models/hexagon.glb')

  return (
    <group>
      <instancedMesh
        castShadow
        receiveShadow
        ref={ref}
        args={
          useGlbModelForHexagon
            ? [nodes.Cylinder.geometry, nodes.Cylinder.material, points?.length]
            : [null, null, points?.length]
        }>
        {!useGlbModelForHexagon && <Hexagon />}
        <meshPhongMaterial shadowSide={THREE.FrontSide} side={THREE.FrontSide} />
      </instancedMesh>
    </group>
  )
}

useGLTF.preload('models/hexagon.glb')
