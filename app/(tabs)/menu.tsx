import { View, Text, StyleSheet, Dimensions, ScrollView, TouchableOpacity, TouchableHighlightComponent } from 'react-native'
import React from 'react'
import Colors from '@/constants/Colors'
import Animated, { interpolate, useAnimatedRef, useAnimatedStyle, useScrollViewOffset } from 'react-native-reanimated'
import { Ionicons } from '@expo/vector-icons'
import Sizes from '@/constants/Sizes'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const { width } = Dimensions.get('window')
const HDR_HEIGHT = 300


const Menu = () => {

    const insets = useSafeAreaInsets();


    const scrollRef = useAnimatedRef<Animated.ScrollView>();
    const scrollOffset = useScrollViewOffset(scrollRef);
  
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
  
    return (
      <View style={styles.container}>
        <Animated.ScrollView ref={scrollRef} scrollEventThrottle={16}>
          <Animated.View style={[styles.headerBack, imageAnimatedStyle]}>
          </Animated.View>
          
            <View style={styles.menuList}>

                <View style={[styles.headerContainer, {left: insets.left,}]}>
                    <Text style={[styles.headerTextStyle]}>Привет</Text>
                    <Text style={[styles.headerTextStyle]}>Виктор</Text>
                </View>


                <Text style={[styles.highlightTextStyle, styles.fieldName]}>Профиль</Text>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Имя</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Логин</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Друзья</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Дата рождения</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                {/* <View style={styles.lineDecoration}></View>

                <Text style={[styles.highlightTextStyle, styles.fieldName]}>Безопасность</Text>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Почта</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Пароль</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <View style={styles.lineDecoration}></View>

                <Text style={[styles.highlightTextStyle, styles.fieldName]}>Приватность</Text>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Камера</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Геолокация</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Микрофон</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.buttons} onPress={() => null}>
                    <View style={styles.field}>
                        <Text style={styles.textStyle}>Фото</Text>
                        <Ionicons name='chevron-forward' size={Sizes.icon_size} color={Colors.white}/>
                    </View>
                </TouchableOpacity> */}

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
      backgroundColor: Colors.white,
    },
  
    menuList: {
        paddingVertical: 36,
        // height: 2000,
        backgroundColor: Colors.black,
        borderRadius: 36,
        marginTop: -36,

      
    },
  
    headerContainer: {
      position: 'absolute',
      marginTop: -102,
      marginHorizontal: 24,
    },
    buttons: {
        marginHorizontal: 26
    },
    fieldName: {
        marginHorizontal: 26,
    },

    lineDecoration: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#1f1f1f",
        marginVertical: 12,
      },


  
    fields: {
      marginHorizontal: 18,
      marginVertical: 26,
    },
    
    field: {
      marginVertical: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
  
    headerTextStyle: {
      fontFamily: "SF-Pro-Display-Heavy",
      flex: 1,
      fontSize: 44,
      lineHeight: 44,
      color: Colors.black,
    },

    highlightTextStyle: {
        fontFamily: "SF-Pro-Display-Semibold",
        fontSize: 24,
        color: "#6f6f6f",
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
  

export default Menu


