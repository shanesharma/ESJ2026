import Video from "react-native-video";
import React from 'react'
import LinearGradient from "react-native-linear-gradient";
import ActionButton from '../ContentButtons/ActionButton'
import CrescentComponent from "../assets/icons/crescent/CrescentComponent"
import {Text, StyleSheet, View} from 'react-native'
import { useNavigation } from "@react-navigation/native";


function SignIn(){
    const navigation = useNavigation()

    return(
        <View style={styles.container}>
            <Video 
                style={styles.BackgroundVideo} 
                muted={true} 
                repeat={true} 
                resizeMode="cover"
                source={require("../assets/This_beautiful_field_of_long_grass_on_a_windy_day_peaceful_relaxing.mp4")}
            />
                <LinearGradient
                    colors={['rgba(5, 5, 5, 0)','rgba(5, 5, 5, 0.1)' ,'rgba(5, 5, 5, 0.7)' , 'rgba(5,5,5,1.0)']}
                    locations={[ 0.0, 0.52 ,0.6, 1]}
                    style={styles.gradient}
                    pointerEvents="none"
                />
            
            <View style={styles.overlay}>
                <View style={styles.textContainer}>
                    <CrescentComponent width={100} height={100}/>
                    <Text style={styles.textFormat}>Welcome to <Text style= {{fontWeight:700}}>Nested</Text></Text>
                </View>
                
                <View style={styles.content}>
                    <ActionButton icons={true} text={"Sign in with Google"} />
                    <ActionButton icons={true} text={"Sign in with Apple"} />
                    <ActionButton icons={true} text={"Continue with Email"} onPress={() => navigation.navigate("CreateAccount",{context:"email"})} />
                    <Text style={styles.tos}>By continuing, you acknowledge that you understand and agree to our <Text style={styles.textLink}>Privacy Policy</Text> and <Text style={styles.textLink}>Terms of Use </Text> </Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignContent: "center",
        justifyContent: "center"
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        alignItems: "center",
        paddingVertical: 60,
        gap: 280, 
    },
    textContainer:{
        justifyContent: "center",
        alignItems: "center",
        gap: 24,
        width: 230 
    },
    textFormat:{
        color: "#FFFFFB",
        fontSize: 24,
        fontWeight: '400',
        textAlign: 'center',
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
    },
    BackgroundVideo:{
        ...StyleSheet.absoluteFillObject,
    },
    content:{
        marginTop: "auto",
        alignItems: "center",
        gap: 18,
        width: "86%",

    },
    tos: {
        color: "#B6B6BE",
        textAlign: "center",
        fontSize: 16,
        fontWeight: 400,
        maxWidth: 316
    },
    textLink:
    {
        color: "#68AEFD",
        textDecorationLine: "underline",
        textDecorationStyle: "solid"
    }
})

export default SignIn