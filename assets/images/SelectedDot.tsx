import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from "react-native-svg"

export default function SelectedDot() {
  return (
    <View style={styles.container}>
      <Svg width="38" height="38" viewBox="0 0 38 38" fill="none">
        <Path d="M19 36.6875C28.7685 36.6875 36.6875 28.7685 36.6875 19C36.6875 9.23146 28.7685 1.3125 19 1.3125C9.23146 1.3125 1.3125 9.23146 1.3125 19C1.3125 28.7685 9.23146 36.6875 19 36.6875Z" fill="#EE4266"/>
        <Path d="M35.1875 19C35.1875 27.9401 27.9401 35.1875 19 35.1875C10.0599 35.1875 2.8125 27.9401 2.8125 19C2.8125 10.0599 10.0599 2.8125 19 2.8125C27.9401 2.8125 35.1875 10.0599 35.1875 19Z" stroke="black" strokeWidth="4" stroke-miterlimit="10"/>
      </Svg>


    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

})
