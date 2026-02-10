import { StyleSheet, Text, View } from 'react-native'
import React, { useMemo, useState } from 'react'
import { s, verticalScale } from 'react-native-size-matters'
import BackButton from '../ContentButtons/BackButton'
import CrescentComponent from '../assets/icons/crescent/CrescentComponent'
import Field from '../components/Field'
import ActionButton from '../ContentButtons/ActionButton'
import { Link, StackActions } from '@react-navigation/native'


const Login = () => {
    const [Email, setEmail] = useState("")
    const [Password, setPassword] = useState("")
    const [Submit, setSubmit] = useState(false)

    const errors = useMemo(() => {})

    const onTextChange = () => {
        setSubmit(false)
    }

    return (
        <View style={styles.content}>
            {/* Header */}
            <View style={styles.header_content}>

                <BackButton/>

                <View style={styles.icon}>
                <CrescentComponent/>
                </View>

            </View>

            {/* Title */}
            <View style={styles.title_content}>
                <Text style={styles.h1}>Log in account</Text>
                <Text style={styles.h2}>Welcome back!</Text>
            </View>

            {/* Fields */}
            <View style={styles.field_content}>
                <Field label={'Email'} placeholder={'email@address.com'} value={Email} error={errors?.email} labelStyle={styles.field_label} setState={setEmail} onTextChange={onTextChange}/>
                <Field label={'Password'} placeholder={'*******'} value={Password} error={errors?.password} labelStyle={styles.field_label} secureTextEntry={true} setState={setPassword} onTextChange={onTextChange}/>
            </View>



            {/* Footer */}
            <View style={styles.footer}>
                <ActionButton text={'Login'} onPress={() => {
                    setSubmit(true)
                }}/>
                <Text style={styles.footer_text}>Don't have an account? <Link to="#" action={StackActions.replace('CreateAccount')} style={styles.link}>Sign up</Link></Text>
            </View>
            
        </View>
    )
}

export default Login

const styles = StyleSheet.create({
  content : {
    flex: 1,
    flexDirection: "column",
    paddingHorizontal: "25",
    backgroundColor: "#121011",
    gap: verticalScale(30),
  },

  footer : {
    marginTop: 'auto',
    marginBottom: verticalScale(50),
    gap: 10,
    flexDirection: 'column',
    alignItems: 'center'
  },

  footer_text : {
    color: 'white'
  },

  link : {
    color: "#68AEFD",
    textDecorationLine: 'underline' 
  },

  header_content : {
    position: 'relative',
    marginTop: verticalScale(50),
    width: "100%",
    height: verticalScale(35),

    flexDirection: 'row',
    justifyContent: 'space-between',

    // backgroundColor: 'red'
  },

  icon : {
    position: 'absolute',
    top: '-10%',
    bottom: 0,
    left: '50%',
    height: '140%',
    aspectRatio: 1.3125,
    transform: [{ translateX: '-50%' }]
  },

  title_content : {
    flexDirection : 'column',
    alignItems: 'center',
    gap: verticalScale(15),
    // backgroundColor: 'blue'
  },

  h1 : {
    color: "#ffffff",
    fontSize: s(24)
  },

  h2 : {
    color: "#868581",
    fontSize: s(16)
  },

  field_content : {
    gap : 20,

    // backgroundColor: 'yellow'
  },

  field_label : {
    color: 'white',
  }
})

