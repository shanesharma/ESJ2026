import React from 'react';
import  Svg  from 'react-native-svg';
import ActionButtonDark from '../ContentButtons/ActionButtonDark'
    
import {View,Image, Pressable, Text,StyleSheet} from 'react-native';

function ClockIn({employeeName, numberOfPatients}){
    return(

        <View style={styles.container}>
            <View style={styles.contentFrame}>
                <View style= {styles.textFrame}>
                    <Text style= {styles.greeting}>Goodmorning, {employeeName}</Text>
                    <Text style= {styles.patientAmount}>You have {numberOfPatients} patients to see today</Text>
                </View>
                <ActionButtonDark text="Check in"></ActionButtonDark>
            </View>
        </View>
    
)}

const styles = StyleSheet.create({
    container:{
        flex:1,
        // From Figm
        display:'flex',
        width: '100%',
        alignItems: 'center',
        borderTopLeftRadius: 38,
        borderTopRightRadius: 38,
        backgroundColor: "#E9EAE4",
        paddingTop: 60
    },
    contentFrame:{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 380
    },
    textFrame:{
        width: 249,
        justifyContent: "center",
        alignItems: "center",
        gap: 12
    },
    greeting:{
        color: "#2B1EE7",
        textAlign: "center",
        fontSize: 32,
        fontWeight: 700,
        lineHeight: 50,
    },
    patientAmount:{
        Color:"#868581",
        fontSize: 20,
        fontWeight:556,
        textAlign: "center"


    },
    
})

export default ClockIn