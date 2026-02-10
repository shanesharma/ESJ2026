import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'

const Field = ({label,value,placeholder, error, info, contentStyle, inputStyle, labelStyle, setState, onTextChange, ...inputProps}) => {
    
    const textChange = (e) => {
        if (setState) {
            setState(e)
        }

        if (onTextChange) {
            onTextChange(e)
        }
    }

    return (
        <View style={[styles.default_content,contentStyle]}>
            <Text style={[styles.default_label,labelStyle]}>{label}</Text>
            {!!info && <Text style={[labelStyle,styles.default_info]}>{info}</Text>}
            <TextInput 
                {...inputProps}
                placeholder={placeholder || ""}
                placeholderTextColor={"#5B5A57"}
                value={value || ""}
                style={[inputStyle,styles.default_input]}
                onChangeText={textChange}
            />
            {!!error && <Text style={styles.error}>{error && `* ${error}`}</Text>}
        </View>
    )
}

export default Field

const styles = StyleSheet.create({
    default_content : {
        gap : 10,
        flexDirection: 'column',
    },

    default_info : {
        color: "#757575",
    },

    default_label : {
        fontSize : s(14),
        fontWeight : "bold",
    },

    default_input : {
        paddingHorizontal : 20,
        paddingVertical : 15,
        color : "#ffffff",
        placeholderTextColor: '#5B5A57',
        fontSize : s(16),
        backgroundColor: "#212224",
        borderRadius : 8
    },

    error : {
        color: 'red',
        fontSize: s(10),
        letterSpacing: 1,
        marginTop: 5
    }
})