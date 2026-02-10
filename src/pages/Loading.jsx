import { StyleSheet, Text, View } from 'react-native'
import React, { useRef } from 'react'
import { DotLottie } from '@lottiefiles/dotlottie-react-native'
import { s } from 'react-native-size-matters';
import { useNavigation, useRoute } from '@react-navigation/native';



const Loading = ({style, isDark, navigateTo}) => {
    const route = useRoute();
    const navigation = useNavigation()
    const Animation = useRef()
    const source = isDark
        ? require('../assets/animations/LoadingDark.lottie')
        : require('../assets/animations/LoadingWhite.lottie');

    const onAnimationComplete = () => {
        let routeGiven = route.params?.navigateTo

        if (!routeGiven) {
            Animation.current?.play()
        } else {
            navigation.replace("App", { routeGiven })
        }
    }

    return (
    <View style={[styles.main,style]}>
        <DotLottie
            ref={Animation}
            source={source}
            autoplay
            style={styles.icon}
            onComplete={onAnimationComplete}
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