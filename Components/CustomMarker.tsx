import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Marker } from 'react-native-maps'
import Dot from '@/assets/images/Dot'
import SelectedDot from '@/assets/images/SelectedDot'


const CustomMarker = ({ place, onPress, selectedDot }:any) => {
  const location = {
    latitude: place.latitude,
    longitude: place.longitude
  }

  const DotView = () => {
    if(selectedDot && selectedDot.id == place.id) {
      return(
        <SelectedDot />
      )
    } else {
      return (
        <Dot />
      )
    }
  }

  return (
    <Marker coordinate={location} onPress={() => onPress(place)}>
        <TouchableOpacity onPress={onPress}>
          {DotView()}
        </TouchableOpacity>
    </Marker> 
  )
}

export default CustomMarker