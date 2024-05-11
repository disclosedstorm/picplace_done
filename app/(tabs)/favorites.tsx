import { View, Text, StyleSheet, Dimensions, ScrollView, TouchableOpacity, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '@/constants/Colors'
import Animated, { interpolate, useAnimatedRef, useAnimatedStyle, useScrollViewOffset } from 'react-native-reanimated'
import { Ionicons } from '@expo/vector-icons'
import Sizes from '@/constants/Sizes'
import { supabase } from '@/config/supabaseClient'
import { Link, useLocalSearchParams } from 'expo-router'
import { User } from '@supabase/supabase-js'

const { width } = Dimensions.get('window')
const HDR_HEIGHT = 300

const Favorites = () => {
  const [user, setUser] = useState<User | null>(null)

  const [favoritesResults, setFavoritesResults] = useState<any[]>([]);


  const deleteFav = async (value:any) => {
      try{
        const { data, error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user?.id)
        .eq('id', value.id)
        } catch(error){
          console.log(error)
  }
}


  useEffect(() => {

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser(user)
      }
    })

    const fetchFavorites = async () => {
      try {
        const { data, error } = await supabase
          .from('favorites')
          .select()
          .eq('user_id', user?.id)
          if (data) {
            setFavoritesResults(data);
          }

      } catch (error) {
        console.log(error);
      }
    };

    const timer = setTimeout(() => {
      if (favoritesResults) {
        fetchFavorites();
      }
    }, 1);
    return () => clearTimeout(timer); 
  }, [user?.id, favoritesResults]);



  return (
    <View style={styles.container}>
        <View style={[styles.headerBack]}/>
        
        <View style={styles.places}>
          <View style={[styles.headerContainer]}>
            <Text style={[styles.headerTextStyle]}>Избранное</Text>
          </View>

          <FlatList
            style={styles.fields}
            data={favoritesResults}
            renderItem={({item}) => (
            <View style={styles.field}>
              <Link href={{pathname: '/details', params: item}} asChild>
                <TouchableOpacity>
                  <Text style={styles.textStyle}>{item.name}</Text>
                  <Text style={styles.lightText}>{item.address}</Text>
                </TouchableOpacity>
                </Link>

                <TouchableOpacity onPress={() => deleteFav(item)}>
                  <Ionicons style={[styles.heartIcon]} name='heart-outline' size={Sizes.icon_size} color={Colors.pink} />
                </TouchableOpacity>
            </View>
            
        )}
          keyExtractor={(item) => item.id.toString()}/>


        </View>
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
  heartIcon: {},

  places: {
    backgroundColor: Colors.black,
    borderRadius: 36,
    marginTop: -36,
    
  },

  headerContainer: {
    position: 'absolute',
    right: 0,
    marginTop: -72,
    marginHorizontal: 24,
  },

  fields: {
    height: '100%',
    marginHorizontal: 26,
    marginVertical: 26,
  },

  field: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,

  },
  
  textPart: {
    marginVertical: 10,
    flexDirection: 'column',
  },

  headerTextStyle: {
    fontFamily: "SF-Pro-Display-Heavy",
    flex: 1,
    fontSize: 44,
    lineHeight: 44,
    color: Colors.black,
    textAlign: 'right',
  },

  textStyle: {
    fontFamily: "SF-Pro-Display-Semibold",
    fontSize: 18,
    color: "#ffffff",
    marginVertical: 5,
  },

  lightText: {
    fontFamily: "SF-Pro-Display-Light",
    fontSize: 16,
    color: "#6f6f6f",
  },

})

export default Favorites
