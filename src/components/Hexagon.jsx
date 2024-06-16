import { useMemo } from "react";
import * as THREE from "three";

function createHexagonShape(size) {
  const shape = new THREE.Shape(); // Créer une Forme 2D

  const sides = 6;
  const Xcenter = 0;
  const Ycenter = 0;

  shape.moveTo(Xcenter + size * Math.cos(0), Ycenter + size * Math.sin(0));

  /* Boucle pour générer les points de l'hexagone */
  for (let i = 1; i <= sides; i += 1) {
    shape.lineTo(
      Xcenter + size * Math.cos((i * 2 * Math.PI) / sides),
      Ycenter + size * Math.sin((i * 2 * Math.PI) / sides)
    );
    /**
     * i = 1 : Angle = (1 * 2 * Math.PI) / 6 = 1/3 de cercle (60 degrés)
     * i = 2 : Angle = (2 * 2 * Math.PI) / 6 = 2/3 de cercle (120 degrés)
     * i = 3 : Angle = (3 * 2 * Math.PI) / 6 = 3/3 de cercle (180 degrés)
     * i = 4 : Angle = (4 * 2 * Math.PI) / 6 = 4/3 de cercle (240 degrés)
     * i = 5 : Angle = (5 * 2 * Math.PI) / 6 = 5/3 de cercle (300 degrés)
     * i = 6 : Angle = (6 * 2 * Math.PI) / 6 = 6/3 de cercle (360 degrés, retour au point de départ)
     */
  }
  return shape;
}

export const Hexagon = ({ size = 10, ...rest }) => {
  /* Utilisation de useMemo pour garder en mémoire la forme de l'hexagone */
  const shape = useMemo(() => createHexagonShape(size), [size]);

  const settings = useMemo(
    () => ({
      steps: 2, // Nombre de subdivisions
      depth: 10, // Profondeur de l'extrusion
      bevelEnabled: true, // Biseau activé
      bevelThickness: 0.2, // Épaisseur du biseau
      bevelSize: 0.5, // Taille du biseau
      bevelOffset: 0, // Décalage du biseau
      bevelSegments: 8, // Nombre de segments du biseau
    }),
    []
  );

  return <extrudeGeometry args={[shape, settings]} {...rest} />;
};
