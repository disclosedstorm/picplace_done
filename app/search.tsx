import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, FlatList, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Colors from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
import Sizes from '@/constants/Sizes'
import { supabase } from '@/config/supabaseClient'
import { Link, useNavigation } from 'expo-router';
import { useEvent } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const places: Object[] = []


const Search = () => {
const insets = useSafeAreaInsets();
const [text, setText] = useState('');

const [searchResults, setSearchResults] = useState<any[]>([]);

const navigation = useNavigation();

  async function findAlike() {
    try{
          const { data, error } = await supabase
          .from('markers')
          .select('*')
          .or(`name.ilike.%${text}%, address.ilike.%${text}%`)
          
                if (data != null) {
                  setSearchResults(data);
              }
     } catch(error){
      console.log(error)
     } 
    }

    useEffect(() => {
      const timer = setTimeout(() => {
        if (text) {
          findAlike();
        } else {
          setSearchResults([]);
        }
      }, 500);
      return () => clearTimeout(timer); 
    }, [text]);

  return (
    <SafeAreaView style={[styles.container, {paddingTop: insets.top}]}>
      
      <View style={[styles.header]}>
        <TouchableOpacity style={styles.buttons} onPress={() => navigation.goBack()}>
          <Ionicons name='chevron-back' size={Sizes.icon_size} color={Colors.white}/>
        </TouchableOpacity>
        <View style={[styles.textInput]}>
          <Ionicons name='search-outline' size={Sizes.icon_small} color={Colors.grey}/>
          <View style={[styles.textField]}>
            <TextInput style={[styles.textStyle]} value={text} onChangeText={value => {setText(value); findAlike()}}>
            </TextInput>
          </View>
            <TouchableOpacity onPress={() => {
              setSearchResults([]);
              setText('');
              }}>
              <Ionicons name='close-outline' size={Sizes.icon_small} color={Colors.grey} />
            </TouchableOpacity>       
        </View>
      </View>

      <FlatList
      style={[styles.textBlock]}
        data={searchResults}
        renderItem={({ item }) => (
          <Link href={{pathname: '/(tabs)/details', params: item}} style={[styles.field]} asChild>
          <TouchableOpacity>
            <View style={[styles.field]}>
              <Text style={[styles.textStyle]}>{item.name}</Text>
              <Text style={[styles.lightText]}>{item.address}</Text>
            </View>
          </TouchableOpacity>
          </Link>
        )}
        keyExtractor={(item) => item.id.toString()}/>
      
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    
    // justifyContent: 'space-between',
    backgroundColor: Colors.black,
  },

  header: {
    justifyContent: 'space-between',
    // backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
  },

  buttons: {
    padding: 12,
    // marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: Colors.black,
    // position: 'absolute',
},

  textInput: {
    marginHorizontal: 12,
    padding: 16,
    backgroundColor: Colors.dark_grey,
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    borderRadius: 18,
  },

  field: {
    paddingVertical: 5,
  },


  textBlock: {
    margin: 18,


  },
  namePlace: {

  },

  textField: {
    marginHorizontal: 10,
    flex: 1,
  },

  textStyle: {
    fontFamily: "SF-Pro-Display-Semibold",
    fontSize: 18,
    lineHeight: 18,
    color: Colors.white,
    marginTop: 5,
  },

  lightText: {
    fontFamily: "SF-Pro-Display-Light",
    fontSize: 16,
    color: Colors.grey,
},

})

export default Search