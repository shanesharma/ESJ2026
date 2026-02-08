import React from "react";
import {Image, Text, View, StyleSheet} from 'react-native';
function PatientCard(props){
    return(
        //Main Frame
        <View style={styles.container}> 
            {/* First row figma*/}
            <View style={styles.test1}>
                <View style={styles.patientInfo}>
                    {/* Name room number and frame*/}
                    <Image source={require("../assets/icons/Shape.png")}></Image>
                    <View style = {{flexDirection: 'row' }}>
                        <View>
                            <Text style = {{color:"#121011", fontSize: 16, fontStyle:'normal', fontFamily: 'SF Pro', fontWeight: 700 ,lineHeight: 28,}}>{props.name}</Text>
                            <Text style = {{color:"#868581",fontFamily: 'SF Pro', fontSize: 14, fontStyle: 'normal', fontWeight: 400}}>Room {props.roomNumber}</Text>
                        </View>
                    </View>
                </View>
                {/*Tasks frame */}
                <View style= {styles.taskFrame}>
                    <Image style = {{opacity: props.numberOfTasks>0 ? 1: 0}} source = {require("../assets/icons/Ellipse_39.png")}></Image>
                    <View style={{flexDirection: 'row', gap: 4, display:'flex', justifyContent: 'center',alignItems: 'baseline'}}>
                        <Text style= {{fontSize: 48, fontWeight: 400,}}>{props.numberOfTasks}</Text>
                        <Text style= {{fontSize: 17, fontWeight: 400, lineHeight:22}}> Tasks</Text>
                    </View>
                </View>
            </View>
            {/*Second row figma */}
            <View style = {styles.bottomRow}>
                <Text style={{color: "#AEAEB2", fontFamily:"Poppins", fontSize: 11}}>Last updated: {props.updatedDate}</Text>
                <View style={props.alertNumbers > 0 ? styles.badAlert: styles.goodAlert}>
                    <Text style = {[{fontSize: 17, fontWeight: 400}, props.alertNumbers > 0 ? {color:'red'} : {color:'black'}]}>{props.alertNumbers} Alerts</Text>
                </View>
            </View>
        </View>
    
)};


const styles = StyleSheet.create({
    /*
    Numbers were found using Figma dev mode
    */
    container: {
        // from figma start
        display:'flex',
        flexDirection: 'column',
        borderRadius: 26,
        justifyContent: 'center',
        alignContent: 'center',
        gap: 24,
        //from figma end
        width: '88%', // calculated from 382/430
        height: '16%', // calculated from 147/932
        paddingLeft: 20,
        paddingRight: 15,
        backgroundColor: "#FFFFFF",
        // display by rows
    },
    test1:{

        //from figma start
        display:'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        alignSelf:'stretch',
        //from figma end
        flexDirection: 'row',
        
        

    },
    taskFrame:{
        //from Figma start
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap:7,
        //from Figma End
        flexDirection: 'row'

    },
    patientInfo:{
        //from Figma start
        display: 'flex',
        alignItems: 'center',
        gap: '12',


        //from Figma end
        flexDirection: 'row',

    },

    bottomRow:{
        //figma Start
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        alignSelf: "stretch",
    },
    
    goodAlert:{
        display:'flex',
        borderRadius:100,
        border: 1,
        paddingLeft: 11,
        paddingRight: 11,
        paddingTop:6,
        paddingBottom: 6,
        borderColor: 'rgba(0, 255, 98, .50)',
        backgroundColor: 'rgba(0, 255, 98, .12)'
    },
    badAlert:{
        display:'flex',
        borderRadius:100,
        border: 1,
        paddingLeft: 11,
        paddingRight: 11,
        paddingTop:6,
        paddingBottom: 6,
        borderColor: '#FDCF87',
        backgroundColor: '#FEDBBC'
    }
})

export default PatientCard