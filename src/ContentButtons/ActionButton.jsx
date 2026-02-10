import React ,{useState} from 'react';

import {Image, Pressable, Text,StyleSheet} from 'react-native';

function ActionButton({isDisabled, text, icons, onPress}){

    return (
        <Pressable
          style={({ pressed }) => [
            styles.container,
            pressed && styles.pressed,
            isDisabled && styles.disabled
          ]}
          onPress={onPress ? onPress : null}
        >
          {icons && (
            <Image
              source={require("../assets/icons/Arrow_up-right.png")}
              style={styles.icon}
            />
          )}
          <Text style={styles.text}>{text}</Text>
        </Pressable>
      );
    }      
const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        // from Figma start
        display:"flex",
        height:50,
        width: "100%",

        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        borderRadius: 25,
        backgroundColor: "#E1DAD0",
        position: 'relative',

    },
    pressed:
    {
        backgroundColor:"#D7CEC1",
    },
    disabled:{
        backgroundColor:"#8F8D89"
    },
    text:
    {
        color: "#121011",
        fontSize: 16,
        fontWeight: 400,

    }
})

export default ActionButton