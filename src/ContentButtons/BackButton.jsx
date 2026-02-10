import React from "react";

import { Pressable, StyleSheet} from "react-native";
import BackArrow from "../assets/icons/BackArrow.JSX";
import { useNavigation } from "@react-navigation/native";

function BackButton()
{   
    const navigation = useNavigation()
    return (<Pressable style = {styles.container} onPress={() => navigation.goBack()}>
        <BackArrow></BackArrow>
    </Pressable>)
}

const styles = StyleSheet.create({
    container:{
        display: "flex",
        padding: 9,
        justifyContent: "center",
        alignItems: "center",

        borderRadius: 100,
        backgroundColor: "rgba(211, 207, 196, 0.60);"
    }
})

export default BackButton;

