import { View, SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Link, useNavigation } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import Colors from '@/constants/Colors'
import Sizes from '@/constants/Sizes'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const HomeHeader = () => {
const insets = useSafeAreaInsets();
const navigation = useNavigation();





  return (
    <SafeAreaView style={[styles.safeArea, {marginVertical: insets.top}]}>
      <View style={styles.container}>
        <Link href={{pathname: '/menu'}} asChild>
        <TouchableOpacity style={styles.buttons}>
          <Ionicons name='menu' size={Sizes.icon_size} color={Colors.white}/>
        </TouchableOpacity>
        </Link>

        <Link href={{pathname: '/favorites'}} asChild>
        <TouchableOpacity style={styles.buttons}>
          <Ionicons name='heart' size={Sizes.icon_size} color={Colors.white}/>
        </TouchableOpacity>
        </Link>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({

  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
  },

  buttons: {
    padding: 12,
    marginHorizontal: 16,
    borderRadius: Sizes.borderRadius,
    backgroundColor: Colors.black,
  },


  safeArea: {
    flex: 1,
  },

});

export default HomeHeader