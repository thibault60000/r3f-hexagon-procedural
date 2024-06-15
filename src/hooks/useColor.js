import { Color, MathUtils } from "three";
import state from "../state";

export default function useColor() {
    const colors = state((state) => state.colors);
    const { eau, rivage, plage, prairie, foret, pierre, neige } = colors;

    const eauValue = eau.value;

    // Utilisation d'une  IIFE (Immediately Invoked Function Expression)
    return (height) => {

        // Création d'un tableau de plage de couleurs
        const colorRanges = [
            { threshold: eauValue, color: eau.color },
            { threshold: eauValue + rivage.value, color: rivage.color },
            { threshold: eauValue + plage.value, color: plage.color },
            { threshold: eauValue + prairie.value, color: prairie.color }, 
            { threshold: eauValue + foret.value, color: foret.color }, 
            { threshold: eauValue + pierre.value, color: pierre.color }, 
        ];

        console.log("cor")
        let selectedColor = new Color(neige.color); // neige (default)

        console.log("selectedColor", selectedColor)
        // On parcourt les plages de couleurs pour trouver la bonne couleur en fonction du seuil
        for (const range of colorRanges) {
            if (height <= range.threshold) {
                selectedColor = new Color(range.color);
                break;
            }
        }

        let initialHsl = { h: 0, s: 1, l: 1 };

        // On récupère la couleur au format HSL (Hue, Saturation, Lightness)
        const hsl = selectedColor.getHSL(initialHsl);

        //  Ajuste la luminosité en fonction de la hauteur, surtout pour les valeurs en dessous de l'eau
        const adjustedLuminance = height <= eauValue
            ? MathUtils.mapLinear(
                /* On remappe la valeur de 0 -> 1 à 0 -> 1.4 */
                Math.pow(1 - (eauValue - height) * 1.3, 6),
                0,
                1,
                0,
                1.4
                )
            : 1;

        // On met à jour la couleur sélectionnée avec la nouvelle luminosité et saturation
        selectedColor.setHSL(
            hsl.h,
            hsl.s * 1.7,
            hsl.l * adjustedLuminance
        );

        return selectedColor;
    };
}

/** mapLinear => Permet de remapper une valeur d'un intervalle à un autre
 * 
 * const x = 5; // Une valeur entre 0 et 10
 * const a1 = 0; // Borne inférieure de l'intervalle d'origine
 * const a2 = 10; // Borne supérieure de l'intervalle d'origine
 * const b1 = 0; // Borne inférieure de l'intervalle cible
 * const b2 = 100; // Borne supérieure de l'intervalle cible

 * const remappedValue = MathUtils.mapLinear(x, a1, a2, b1, b2);
 * console.log(remappedValue); // 50
 */