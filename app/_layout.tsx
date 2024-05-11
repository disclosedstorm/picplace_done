import { Stack, useNavigation } from 'expo-router';
import HomeHeader from '@/Components/HomeHeader';
import BackHeader from '@/Components/BackHeader'
import MenuHeader from '@/Components/MenuHeader'
import { Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Sizes from '@/constants/Sizes';
import { useState } from 'react';
import { Session } from '@supabase/supabase-js'
import { useFonts } from 'expo-font';



export const unstable_settings = {
  initialRouteName: '(tabs)/login',
};

export default function RootLayoutNav() {

  // const navigation = useNavigation();

  return (
      <Stack>

        <Stack.Screen name="(tabs)/login" options={{
          headerShown: false,
          headerTransparent: true,
        }} />

        <Stack.Screen name="(tabs)/index" options={{
          headerShown: false,
          headerTransparent: true,
        }} />

        <Stack.Screen name="(tabs)/map" options={{
          header: () => <HomeHeader />,
          headerTransparent: true,
        }} />

        <Stack.Screen name='(tabs)/favorites' options={{
          header: () => <BackHeader />,
          headerTransparent: true,
          animation: 'slide_from_bottom',
        }}/>

      <Stack.Screen name='(tabs)/menu' options={{
          header: () => <MenuHeader />,
          headerTransparent: true,
          animation: 'slide_from_bottom',
        }}/>
        <Stack.Screen name='search' options={{
          headerShown: false,
          // headerTransparent: true,
          // presentation: 'card',
          animation: 'slide_from_bottom',
        }}/>

        <Stack.Screen name='(tabs)/details' options={{
          headerTransparent: true,
          // headerShown: false,
          header: () => <BackHeader/>,
          animation: 'slide_from_bottom',

        }}
        />
      </Stack>
  );
}
