import * as React from "react";
import Svg, { Circle } from "react-native-svg";

const SvgComponent = (props) => (
  <Svg
    width={17}
    height={17}
    viewBox="0 0 17 17"
    {...props}
  >
    <Circle cx={8.5} cy={8.5} r={8.5} fill="#FF383C" />
  </Svg>
);

export default SvgComponent;