import React from "react";
import { StyleSheet } from "react-native";
import Svg, {
  ClipPath,
  Defs,
  G,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from "react-native-svg";

/**
 * Fundo decorativo em SVG desenhado com `react-native-svg`.
 * As tags e props seguem o padrão camelCase do React Native SVG.
 */
export default function Background() {
  return (
    <Svg
      style={styles.container}
      width="100%"
      height="100%"
      viewBox="0 0 1080 2340"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Defs>
        <LinearGradient
          id="paint0_linear_1737_2369"
          x1="540"
          y1="1348"
          x2="540"
          y2="2340"
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#003F97" />
          <Stop offset="1" stopColor="#003F97" stopOpacity="0.25" />
        </LinearGradient>
        <ClipPath id="clip0_1737_2369">
          <Rect width="1080" height="2340" fill="white" />
        </ClipPath>
      </Defs>

      <G clipPath="url(#clip0_1737_2369)">
        <Path
          opacity={0.1}
          d="M897.398 2340H1079.41C1079.86 2318.5 1080 2296.54 1080 2274C1067.2 2016.87 954.521 1780.13 767.179 1606.69C557.311 1412.4 275.07 1323.85 0 1353.65V1452.22C4.48524 1452.84 8.97461 1453.49 13.4686 1454.19C8.94116 1457.65 4.45172 1461.13 0 1464.65V1613.27C55.4023 1557.63 119.423 1509.5 189.78 1485.66C276.752 1456.2 366.582 1478.22 428.585 1545.32C511.285 1634.82 543.606 1768.45 559.54 1887.02L527.431 1905.57V1905.58C358.777 1827.12 182.01 1776.67 0 1753.26V1824.35C163.906 1861.32 321.066 1919.38 471.003 1997.46C453.926 2081.58 502.601 2160.86 584.53 2184.85C585.498 2237.13 583.27 2288.73 579.389 2340H647.213C657.307 2288.39 665.189 2236.27 670.73 2183.74C692.2 2177.15 708.445 2167.96 726.385 2155.51C790.322 2207.71 854.544 2268.95 897.398 2340ZM783.725 2059.04C855.615 2112.58 913.526 2172.22 964.629 2237.99C939.87 1983.48 805.595 1757.25 602.429 1611.44C639.633 1697.89 660.622 1786.16 670.68 1878.4C749.69 1902.12 795.708 1976.76 783.725 2059.04Z"
          fillRule="evenodd"
          clipRule="evenodd"
          fill="url(#paint0_linear_1737_2369)"
        />
      </G>
    </Svg>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    pointerEvents: "none",
  },
});
