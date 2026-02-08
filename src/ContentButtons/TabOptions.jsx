import React from 'react';

import {View, Pressable, StyleSheet, Image, Text} from 'react-native';

function TabOptions(){
    return(
        <View style={styles.container}>
            <Pressable style={styles.iconFrame}>
                <Image source={require("../assets/icons/Navigation-Deck/Clipboard.png")}/>
                <Text>Home</Text>
            </Pressable>
            <Pressable style={styles.iconFrame}>
                <Image source={require("../assets/icons/Navigation-Deck/Box.png")}/>
                <Text>Label</Text>
            </Pressable>
            <Pressable style={styles.iconFrame}>
                <Image source={require("../assets/icons/Navigation-Deck/User.png")}/>
                <Text>Me</Text>
            </Pressable>
        </View>

    )}


const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        //from Figma Start
        display: "flex",
        width: 430,
        height: 102,
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#FFFFFB",
        paddingLeft: 65,
        paddingRight: 65
        //Figma End
    },
    iconFrame:{
         // Figma start
         display: "flex",
         width: 44,
         alignItems: "center",
         gap: 4,
         flexShrink: 0

    },
    
})

export default TabOptions