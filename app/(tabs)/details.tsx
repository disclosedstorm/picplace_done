import { View, Text, SafeAreaView, Dimensions, TouchableOpacity, StyleSheet, Image } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams } from "expo-router";
import Animated, { interpolate, useAnimatedRef, useAnimatedStyle, useScrollViewOffset } from 'react-native-reanimated'
import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import Sizes from '@/constants/Sizes';
import { supabase } from '@/config/supabaseClient'

const { width } = Dimensions.get('window')
const HDR_HEIGHT = 300

const DetailedPage = () => {

  const place = useLocalSearchParams();

  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollViewOffset(scrollRef);
  const [liked, setLiked] = useState(false);
  // console.log('Place: ', place.status)
  console.log('loked: ', liked)


  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const { data, error } = await supabase
          .from('favorites')
          .select()
          .eq('id', place.id);

          console.log(data)
        if (data && data.length > 0) {
          setLiked(true);
        } else {
          setLiked(false)
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchFavorites();
  }, [liked]);


  const imageAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{
        translateY: interpolate(
          scrollOffset.value,
          [-HDR_HEIGHT, 0, HDR_HEIGHT],
          [-HDR_HEIGHT / 2, 0, HDR_HEIGHT * 0,75]
        ), 
      },
      {
        scale: interpolate(
          scrollOffset.value,
          [-HDR_HEIGHT, 0, HDR_HEIGHT],
          [2, 1, 1]
        )
      },
    ]
    };
  })

  const addFav = async (value:boolean) => {
    if (value){
      try{
      const { data, error } = await supabase
      .from('favorites')
      .insert({
        id: place.id,
        name: place.name,
        address: place.address,
        description: place.description,
        image: place.image
      })
      // .eq('id', place.id)

      // console.log(data)
      } catch(error){
        console.log(error)
      } 
    } else {
      try{
        const { data, error } = await supabase
        .from('favorites')
        .delete()
        .eq('id', place.id)
        } catch(error){
          console.log(error)
    }

    // const favorites = async () => {
    //   try {
    //     const { data, error } = await supabase
    //     .from('favorites')
    //     .select()
    //     .eq('id', place.id)
    //     console.log(data)
    //     if (data && data.length > 0) {
    //       setLiked(true)
    //     }
        

    //   } catch (error) {
    //     console.log(error)
    //   }
    // }
    // favorites();
}}

  return (
    <View style={styles.container}>
      <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
        <Animated.View style={[styles.headerBack, imageAnimatedStyle]}>
          <Image src={`${place.image}`} style={{width: '100%', height: '100%'}}/>
        </Animated.View>
        
        <View style={styles.places}>
          <View style={styles.fields}> 
          <View style={[styles.headerContainer]}>
            <Text style={[styles.headerTextStyle]}>{place.name}</Text>
          </View>
          <View style={[styles.address]}>
            <Text style={[styles.lightText]}>{place.address}</Text>
            <TouchableOpacity onPress={() => {
              addFav(!liked);
              setLiked(!liked)
            }}>
              
              {liked && <Ionicons style={[styles.heartIcon]} name='heart-outline' size={Sizes.icon_size} color={Colors.pink} />}
              {!liked && <Ionicons style={[styles.heartIcon]} name='heart-outline' size={Sizes.icon_size} color={Colors.white} />}
              
            </TouchableOpacity>
          </View>
          <View style={[styles.description]}>
            <Text style={[styles.textStyle]}>{place.description}</Text>
          </View>
          </View>
        </View>
      </Animated.ScrollView>    
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },

  headerBack: {
    width,
    height: HDR_HEIGHT,
    backgroundColor: Colors.pink,
  },

  places: {
    backgroundColor: Colors.black,
    borderRadius: 36,
    marginTop: -36,
    
  },

  heartIcon: {
    margin: 5,
  },

  address: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerContainer: {
    
    // backgroundColor: Colors.white,
    // position: 'absolute',
    // marginTop: -72,
    // marginHorizontal: 24,
  },

  description: {
    marginVertical: 16,
  },

  fields: {
    marginHorizontal: 26,
    marginVertical: 26,
  },
  
  field: {
    marginVertical: 10,
  },

  headerTextStyle: {
    fontFamily: "SF-Pro-Display-Heavy",
    flex: 1,
    fontSize: 36,
    lineHeight: 44,
    color: Colors.white,
    // textAlign: 'right',
  },

  textStyle: {
    fontFamily: "SF-Pro-Display-Semibold",
    fontSize: 18,
    color: "#ffffff",
    marginTop: 5,
  },

  lightText: {
    fontFamily: "SF-Pro-Display-Light",
    fontSize: 16,
    color: "#6f6f6f",
  },
})

export default DetailedPage