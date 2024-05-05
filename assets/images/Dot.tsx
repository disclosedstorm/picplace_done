import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from "react-native-svg"

export default function SelectedDot() {
  return (
    <View style={styles.container}>
      <Svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <Path d="M19 36C28.3888 36 36 28.3888 36 19C36 9.61116 28.3888 2 19 2C9.61116 2 2 9.61116 2 19C2 28.3888 9.61116 36 19 36Z" fill="#60CB64"/>
            <Path d="M34 19C34 27.2843 27.2843 34 19 34C10.7157 34 4 27.2843 4 19C4 10.7157 10.7157 4 19 4C27.2843 4 34 10.7157 34 19Z" stroke="black" strokeWidth="4" stroke-miterlimit="10"/>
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
