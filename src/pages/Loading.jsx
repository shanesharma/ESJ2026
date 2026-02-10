import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { DotLottie } from '@lottiefiles/dotlottie-react-native'
import { s } from 'react-native-size-matters';

const Loading = ({style, isDark}) => {
    const source = isDark
        ? require('../assets/animations/LoadingDark.lottie')
        : require('../assets/animations/LoadingWhite.lottie');

    return (
    <View style={[styles.main,style]}>
        <DotLottie
            source={source}
            loop
            autoplay
            style={styles.icon}
        />
    </View>
    )
}

export default Loading

const styles = StyleSheet.create({
    main : {
        position: 'relative',
        flex: 1,
        backgroundColor: "#121011",
        flexDirection: 'column',
        justifyContent: 'center',
    },

    icon : {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: s(150),
        height: s(150),
        transform: [
            { translateX: '-50%' },
            { translateY: '-75%' }
        ]
    }
})