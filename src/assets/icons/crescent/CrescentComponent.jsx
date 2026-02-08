import * as React from "react";
import Svg, { G, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const CrescentComponent = (props) => (
  <Svg
    width={132}
    height={100}
    viewBox="0 0 132 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <G filter="url(#filter0_d_53_144)">
      <Path
        d="M65.5137 6C96.1727 6.00012 121.026 23.9088 121.026 46C121.026 68.0911 96.1726 85.9999 65.5137 86C34.8546 86 10.0001 68.0912 10 46C10 23.9087 34.8545 6 65.5137 6ZM65.4277 10.8643C43.4293 10.8644 25.5957 19.4241 25.5957 29.9834C25.5957 40.5427 43.4293 49.1024 65.4277 49.1025C87.4264 49.1025 105.261 40.5428 105.261 29.9834C105.261 19.424 87.4264 10.8643 65.4277 10.8643Z"
        fill="#FFFFFB"
      />
    </G>
    <Defs></Defs>
  </Svg>
);
export default CrescentComponent;