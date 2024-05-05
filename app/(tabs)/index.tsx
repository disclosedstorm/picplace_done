import { View, Text, StyleSheet, Touchable, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import MapView, { Marker } from 'react-native-maps';
import { useFonts } from 'expo-font';
import * as Location from 'expo-location'

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import  SearchBar  from '@/Components/SearchBar';
import PlaceDetails from '@/Components/PlaceDetails'
import CustomMarker from "@/Components/CustomMarker"

import { supabase } from '@/config/supabaseClient'
import { Ionicons } from '@expo/vector-icons';
import Sizes from '@/constants/Sizes';
import Colors from '@/constants/Colors';

import SelectedDot from '@/assets/images/SelectedDot'
import Dot from '@/assets/images/Dot';


// const places: any[] = []


const Home = () => {
  const [placeResults, setPlaceResults] = useState<any[]>([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const insets = useSafeAreaInsets();
  // const placeResults:any[] = [];
  
  
  const [fontsLoaded, fontError] = useFonts({
    'SF-Pro-Display-Heavy': require('@/assets/fonts/SF-Pro-Display-Heavy.otf'),
    'SF-Pro-Display-Semibold': require('@/assets/fonts/SF-Pro-Display-Semibold.otf'),
    'SF-Pro-Display-Light': require('@/assets/fonts/SF-Pro-Display-Light.otf'),
  });

  const [location, setLocation] = useState({
    latitude: 55.751244,
    longitude: 37.618423,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  })

  async function getPlaces() {
    if (placeResults.length != 0) {
      placeResults.slice(0, placeResults.length);
    }
    try{
        const { data, error } = await supabase.from('places').select('*');
        
        if (data != null) {
          setPlaceResults(data);
            // data.map((value) => {
            //     placeResults.push({
            //         id: value.id,
            //         location: {
            //             latitude: value.latitude, 
            //             longitude: value.longitude},
            //     })
            // })
        }         
    } catch (error) {
        console.log(error)
    }
}
  const getPermission = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      console.log("Pleace grant location permition");
      return;
    }

    let location = await Location.getCurrentPositionAsync({
    })
    
    setLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    })        
  };

  useEffect(() => {
    getPermission();
    getPlaces();
    
  }, [])

  

  // console.log(placeResults)

if (!fontsLoaded) {
  return null
}
  return (
    
    <View style={styles.container}>
      
      <MapView 
      showsUserLocation={true}
      // followsUserLocation={true}
      style={styles.map}
      region={location}>
        {placeResults.map((place) => (
          <CustomMarker key={place.id} place={place} selectedDot={selectedPlace} onPress={() => setSelectedPlace(place)} /> ))}
            {/* {console.log(selectedPlace.id, place.id)} */}
            {/* {console.log('index: ', selectedPlace)} */}
          {/* </CustomMarker> */}
        
      </MapView>
      <View style={[styles.search, {bottom: insets.bottom, left: insets.left, right: insets.right}]}>
        {selectedPlace && 
        <View style={styles.icon}>
          <TouchableOpacity onPress={() => setSelectedPlace(null)}>
          <Ionicons name='close-outline' size={Sizes.icon_size} color={Colors.white} />
          </TouchableOpacity>
        </View> }
        
        {selectedPlace && <PlaceDetails place={selectedPlace} /> }
        {!selectedPlace && <SearchBar/>}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  icon: {
    position: 'absolute',
    right: 26,
    bottom: 145,
    zIndex: 2,
  },

  search: {
    position: 'absolute',
    // width: '100%',
    // flex: 1,
    // zIndex: 2,
  },
  
  map: {
    flex: 1,
  },
})

export default Home;