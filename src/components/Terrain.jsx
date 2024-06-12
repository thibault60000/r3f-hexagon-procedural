import state from "../state";
import useThreeNoice from "../hooks/useThreeNoise";
import { useRef } from "react";

export const Terrain = ({ points }) => {
  // Récupère les différents states
  const colors = state((state) => state.colors);
  const eauValue = colors.eau.value;
  const generation = state((state) => state.generation);

  // Définit les hooks avec la valeur de l'eau
  const noise = useThreeNoice(eauValue);
  const color = useColor(colorValue);

  const ref = useRef();

  const generate = () => {
    // TODO
  };

  return <group></group>;
};
