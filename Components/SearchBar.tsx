import { View, Text, StyleSheet, Dimensions, TouchableOpacity, SafeAreaView, Pressable } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import Sizes from '@/constants/Sizes';
import { useNavigation } from 'expo-router'
import { Link } from 'expo-router';
import search from '@/app/search';


const { width } = Dimensions.get('window')


const SearchBar = () => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

  return (
    // <SafeAreaView style={[styles.safeArea]}></SafeAreaView>
    //   <View>
    //       <TouchableOpacity style={[styles.search]} onPress={() => null}>
    //         <Ionicons name='search' style={styles.iconStyle} size={Sizes.icon_small} color={Colors.grey}/>
    //         <Text style={styles.lightText}>Поиск</Text>
    //       </TouchableOpacity>
    //   </View>
    // </SafeAreaView>


    <SafeAreaView style={[styles.safeArea]}>
      <Link href={'/search'} asChild>
        <TouchableOpacity>
          <View style={[styles.search]}>
            <Ionicons name='search' size={Sizes.icon_small} color={Colors.grey} style={styles.iconStyle}/>
            <Text style={styles.lightText}>Поиск</Text>
          </View>
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Colors.dark_grey,
    borderRadius: 18,
    marginVertical: 32,
    marginHorizontal: 24,

    // justifyContent: 'centser',
    // flex: 1,
    // height: 25,
    // zIndex: 2,

  },

  container: {
    // alignItems: 'center',

  },

  search: {
    alignItems: 'center',
    flexDirection: 'row',
    // padding: 14,
    // justifyContent: 'flex-start',
    // verticalAlign: 'middle',      
  },

    iconStyle: {
      padding: 14,
      // backgroundColor: '#ffffff',
      // width: Sizes.icon_small * 2,
    },

    lightText: {
      fontFamily: 'SF-Pro-Display-Light',
      fontSize: 18,
      color: '#6f6f6f',
      // backgroundColor: Colors.white,
      // width: 50,
    },
})

export default SearchBar