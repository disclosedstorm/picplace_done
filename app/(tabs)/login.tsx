import { View, Text, StyleSheet, Alert, TextInput, Button, TouchableOpacity, SafeAreaView } from 'react-native'
import React, { useState } from 'react'
import { supabase } from '@/config/supabaseClient'
import { router } from 'expo-router'
import Colors from '@/constants/Colors'
import { useFonts } from 'expo-font'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    async function signInWithEmail() {
        setLoading(true)
        const { error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        })
    
        if (error) Alert.alert(error.message)
        else {
          router.replace('/(tabs)/map')
        }
        setLoading(false)
      }
    
      async function signUpWithEmail() {
        setLoading(true)
        const {
          data: { session },
          error,
        } = await supabase.auth.signUp({
          email: email,
          password: password,
        })
    
        if (error) Alert.alert(error.message)
          else if (!session) Alert.alert('Please check your inbox for email verification!')
        setLoading(false)
      }


  return (
    <SafeAreaView style={styles.container}>
        <Text style={[styles.textStyle, styles.textHeader]}>Email</Text>
        <View style={[styles.textField]}>
            <TextInput 
                onChangeText={(text) => setEmail(text)}
                value={email}
                placeholder="email@address.com"
                autoCapitalize={'none'}
                style={[styles.textInput, styles.textStyle]}
            />
        </View>
        <Text style={[styles.textStyle, styles.textHeader]}>Пароль</Text>
        <View style={styles.textField}>
            <TextInput
                onChangeText={(text) => setPassword(text)}
                value={password}
                secureTextEntry={true}
                placeholder="Password"
                autoCapitalize={'none'}
                style={[styles.textInput, styles.textStyle]}
            />
        </View>
    <View style={[styles.buttons]}>
      <TouchableOpacity style={[styles.button]} disabled={loading}  onPress={() => signInWithEmail()}>
        <Text style={[styles.textStyle]}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button]} disabled={loading} onPress={() => signUpWithEmail()}>
        <Text style={[styles.textStyle]}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  </SafeAreaView>
  )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
    //   justifyContent: 'center',
    //   alignItems: 'center',
      backgroundColor: Colors.black,
    },
    block: {
        marginVertical: 50,
    },
    buttons: {
        alignSelf: 'stretch',
        marginHorizontal: 16,

    },
    button: {
        borderRadius: 10,
        backgroundColor: Colors.dark_grey,
        alignItems: 'center',
        
        marginVertical: 10,
        paddingVertical: 15,
    },

    textHeader: {
        marginHorizontal: 16,

    },

    textStyle: {
        fontFamily: "SF-Pro-Display-Semibold",
        fontSize: 18,
        lineHeight: 18,
        color: Colors.white,
        marginTop: 5,
      },

    textField: {

        alignSelf: 'stretch',
        marginHorizontal: 10,
        marginVertical: 15,
        paddingVertical: 15,
        backgroundColor: Colors.dark_grey,
        borderColor: Colors.grey,
        borderWidth: 1,
        borderRadius: 15,
    },

    textInput: {
    
    paddingHorizontal: 15,
    },

  })

export default Login