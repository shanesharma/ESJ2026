import * as React from "react";
import Svg, { G, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const CrescentComponent = (props) => (
  <Svg
    preserveAspectRatio="xMidYMid meet"
    viewBox="0 0 63 48"
    {...props}
  >
    <G filter="url(#filter0_d_879_2016)">
      <Path
        d="M31.2734 2.86426C45.909 2.86426 57.7734 11.4134 57.7734 21.959C57.7732 32.5045 45.9089 41.0527 31.2734 41.0527C16.638 41.0527 4.77363 32.5044 4.77344 21.959C4.77344 11.4134 16.6379 2.86429 31.2734 2.86426ZM31.2324 5.18652C20.7312 5.18659 12.2188 9.27286 12.2188 14.3135C12.2191 19.354 20.7314 23.4404 31.2324 23.4404C41.7336 23.4404 50.2468 19.354 50.2471 14.3135C50.2471 9.27282 41.7338 5.18652 31.2324 5.18652Z"
        fill="#FFFFFB"
      />
    </G>
    <Defs></Defs>
  </Svg>
);
export default CrescentComponent;
