import { StyleSheet, Switch, Text, View } from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'

const BoolField = ({value, setState, text, layoutStyle, error, onValueChange, ...inputFields}) => {

    const valueChange = (v) => {
        if (setState) {
            setState(v)
        }

        if (onValueChange) {
            onValueChange(v)
        }
    }

    return (
        <View style={styles.content}>
            <View style={[styles.default_layout,layoutStyle]}>
                <Switch 
                    value={value}
                    onValueChange={valueChange}
                    {...inputFields}
                />    
                <Text style={[styles.default_text]}>{text}</Text>
            </View>
            {!!error && <Text style={styles.error}>{error && `* ${error}`}</Text>}
        </View>
    )
}

export default BoolField

const styles = StyleSheet.create({
    content: {
        width: '100%',
        flexDirection: 'column',
        gap: 10
    },

    default_layout : {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10
    },

    default_text : {
        color: 'white',
        fontSize: 16
    },

    error : {
        color: 'red',
        fontSize: s(10),
        letterSpacing: 1,
        marginTop: 5
    }
})