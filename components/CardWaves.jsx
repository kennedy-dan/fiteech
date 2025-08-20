import { View, Text } from 'react-native'
import React from 'react'
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';

const CardWaves = () => {
  return (
   <Svg height="100%" width="100%" viewBox="0 0 1440 320" style={{ position: 'absolute', bottom: 0, left: 0 }}>
    <Defs>
      <LinearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor="#1e40af" stopOpacity="1" />
        <Stop offset="1" stopColor="#3b82f6" stopOpacity="1" />
      </LinearGradient>
    </Defs>
    <Path
      fill="url(#waveGradient)"
      d="M0,224L60,202.7C120,181,240,139,360,112C480,85,600,75,720,96C840,117,960,171,1080,197.3C1200,224,1320,224,1380,224L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
    />
  </Svg>
  )
}

export default CardWaves