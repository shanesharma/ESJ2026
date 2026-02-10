import React from 'react'
import { Pressable, StyleSheet} from "react-native";
import BackArrow from "../assets/icons/BackArrow.JSX";
import { useNavigation } from "@react-navigation/native";


const BackButton = ({onPress}) => {
    const navigation = useNavigation()
    return (
        <Pressable style = {styles.container} onPress={() => onPress ? onPress() : navigation.goBack()}>
            <BackArrow/>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container:{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height : '100%',
        aspectRatio: 1/1,
        maxHeight: 50,

        borderRadius: 10000,
        backgroundColor: "rgba(255, 255, 255, 0.89);"
    }
})

export default BackButton