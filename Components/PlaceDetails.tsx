import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image} from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '@/constants/Colors'
import { Link } from 'expo-router';
import { supabase } from '@/config/supabaseClient';

const PlaceDetails = ({ place }:any) => {

    const [placeDetail, setPlaceDetail] = useState<any | null>(null);
    
    async function PlaceDetailCard() {
        try{
            const { data, error } = await supabase
            .from('markers')
            .select('*')
            .eq('id', place.id)
            if (data && data.length > 0) {
                setPlaceDetail(data[0]); 
            }
                } catch(error){
                console.log(error)
                } 
            } 
        useEffect(() => {
            PlaceDetailCard();
        }, [place])

    return (
    <SafeAreaView>
        <Link href={{pathname: '/(tabs)/details', params: placeDetail  }} asChild>
        <TouchableOpacity style={styles.container}> 
            <View style={styles.textBlock}>
                <View style={styles.textHeader}>
                    <Text style={styles.headerTextStyle}>{placeDetail && placeDetail.name}</Text>
                </View>
                <View style={styles.address}>
                    <Text style={styles.lightText}>{placeDetail && placeDetail.address}</Text>
                </View>                
            </View> 
            <View style={styles.imageBlock}>
                <Image source={{uri: placeDetail && placeDetail.image}} style={[styles.image]}/>

            </View>
        </TouchableOpacity>
        
        </Link>   
    </SafeAreaView>
    
  )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.dark_grey,
        position: 'absolute',
        height: 150,
        bottom: 30,
        borderRadius: 18,
        marginHorizontal: 24,
        flexDirection: "row",
        overflow: 'hidden',    
        
    },

    icon: {
        position: 'absolute',
        zIndex: 2,
        right: 2,
        top: 2,
    },

    textBlock: {
        padding: 15,
        width: "60%",
    },

    imageBlock: {
        width: "40%",
        height: "100%",
        // backgroundColor: Colors.grey,
        
    },
    image: {
        width: '100%',
        height: '100%',

    },

    textHeader: {},

    address: {
        marginVertical: 12,
    },

    headerTextStyle: {
        fontFamily: "SF-Pro-Display-Heavy",
        fontSize: 20,
        color: Colors.white,
    },
    
    textStyle: {
        fontFamily: "SF-Pro-Display-Semibold",
        fontSize: 14,
        color: Colors.white,
        marginTop: 5,
     },

     lightText: {
        fontFamily: "SF-Pro-Display-Light",
        fontSize: 16,
        color: Colors.grey,
    },

})

export default PlaceDetails