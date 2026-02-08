import React ,{useState} from 'react';

import {Image, Pressable, Text,StyleSheet} from 'react-native';

function ActionButtonDark({isDisabled, text, icons}){

    return (
        <Pressable
          style={({ pressed }) => [
            styles.container,
            pressed && styles.pressed,
            isDisabled && styles.disabled
          ]}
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
        width: 373,
        paddingHorizontal: 78,

        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        borderRadius: 25,
        backgroundColor: "#121011"

    },
    pressed:
    {
        backgroundColor:"#5B5457",
    },
    disabled:{
        backgroundColor:"#8F8D89"
    },
    text:
    {
        color: "#FFFFFB",
        fontSize: 16,
        fontWeight: 400,

    }
})

export default ActionButtonDark