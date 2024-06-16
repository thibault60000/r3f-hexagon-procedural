import { useMemo } from "react";
import {
  MeshBasicNodeMaterial,
  tslFn,
  vec2,
  color,
  mix,
  vec3,
  max,
  positionWorld,
  normalWorld,
  uniform,
} from "three/nodes";

/* TSL (ThreeJs Shading Language) : https://github.com/mrdoob/three.js/wiki/Three.js-Shading-Language */

export const GridMaterial = () => {
  const material = useMemo(() => {
    const projectedGridUv = tslFn(([position, normal]) => {
      const dotX = normal.dot(vec3(1, 0, 0)).abs();
      const dotY = normal.dot(vec3(0, 1, 0)).abs();
      const dotZ = normal.dot(vec3(0, 0, 1)).abs();

      const uvX = position.yz.toVar();
      const uvY = position.xz.toVar();
      const uvZ = position.xy.toVar();

      const uv = uvX;

      If(dotZ.greaterThan(dotX), () => {
        uv.assign(uvZ);
      });
      If(dotY.greaterThan(dotX).and(dotY.greaterThan(dotZ)), () => {
        uv.assign(uvY);
      });

      return uv;
    });

    const projectedGrid = tslFn(([scale, thickness, offset]) => {
      const uv = projectedGridUv(positionWorld, normalWorld)
        .div(scale)
        .add(offset)
        .mod(1);
      return max(uv.x.step(thickness), uv.y.step(thickness));
    });

    const scaleUniform = uniform(0.1);
    const thicknessUniform = uniform(0.15);
    const offsetUniform = uniform(vec2(0, 0));
    const colorUniform = uniform(color("#705df2"));

    const gridMaterial = new MeshBasicNodeMaterial();
    gridMaterial.colorNode = vec3(
      mix(
        color("#19191f"),
        colorUniform,
        projectedGrid(scaleUniform, thicknessUniform, offsetUniform)
      )
    );

    return gridMaterial;
  }, []);

  return material;
};
