import React, { useCallback, useEffect, useState } from 'react'
import { Alert, StyleSheet, View, AppState } from 'react-native'
import { supabase } from '@/config/supabaseClient'
import { Button, Input } from 'react-native-elements'
import { SplashScreen, router } from 'expo-router';
import { useFonts } from 'expo-font';
import { Session } from '@supabase/supabase-js'


export default function Index() {
  const [session, setSession] = useState<Session | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const [fontsLoaded, fontError] = useFonts({
    'SF-Pro-Display-Heavy': require('@/assets/fonts/SF-Pro-Display-Heavy.otf'),
    'SF-Pro-Display-Semibold': require('@/assets/fonts/SF-Pro-Display-Semibold.otf'),
    'SF-Pro-Display-Light': require('@/assets/fonts/SF-Pro-Display-Light.otf'),
  });
  

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        router.replace('/(tabs)/map')
      } else {
        console.log('no user')
      }
    })

    supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        router.replace('/(tabs)/map')
      } else {
        console.log('no user')
        router.replace('/(tabs)/login')
      }
    })
  }, [])

}