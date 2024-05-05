import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation } from 'expo-router'
import { Ionicons } from '@expo/vector-icons';
import Sizes from '@/constants/Sizes';
import Colors from '@/constants/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


const HDR_HEIGHT = 300

const FavoritesHeader = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={[styles.safeArea, {marginVertical: insets.top}]}>
        <View style={styles.container}>
            <TouchableOpacity style={styles.buttons} onPress={() => navigation.goBack()}>
                <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
            </TouchableOpacity>
        </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },

    container: {
        justifyContent: 'flex-end',
        flexDirection: 'row',


    },

    buttons: {
        padding: 12,
        marginHorizontal: 16,
        borderRadius: 16,
        backgroundColor: Colors.black,
    },

    headerTextStyle: {
        fontFamily: 'SF-Pro-Display-Heavy',
        flex: 1,
        fontSize: 44,
        lineHeight: 44,
        alignSelf: 'center',
        textAlign: 'right',
        marginHorizontal: 16,
    },
})

export default FavoritesHeader