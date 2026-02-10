import { Text, StyleSheet, View, TouchableOpacity } from 'react-native'
import React, { Component, useMemo, useState } from 'react'
import { s, verticalScale } from 'react-native-size-matters'
import { Link, StackActions, useNavigation } from '@react-navigation/native'
import BackButton from "../ContentButtons/BackButton"
import CrescentComponent from "../assets/icons/crescent/CrescentComponent"
import ActionButton from '../ContentButtons/ActionButton'
import Field from "../components/Field"
import BoolField from "../components/BoolField"


export default function CreateAccount() {
  const navigator = useNavigation()
  const [Email, setEmail] = useState("")
  const [Password, setPassword] = useState("")
  const [ConfirmPassword, setConfirmPassword] = useState("")
  const [Terms, setTerms] = useState(false)
  const [Submit, setSubmit] = useState(false)

  const errors = useMemo(() => {
    if (Submit) {
      const e = {}
      const password = Password && Password.trim().replaceAll(" ","") || ""
      const confirmPassword = ConfirmPassword && ConfirmPassword.trim().replaceAll(" ","") || ""

      if (!/^\S+@\S+\.\S+$/.test(Email)) e.email = "Invalid Email";
      if (password.length < 8) e.password = "Password must be 8+ chars";
      if (password != confirmPassword) e.confirmedPassword = "Passwords do no match"
      if (!Terms) e.terms = "Accept the Terms of Service"

      console.log(e.length)
      if (e.length) {
        setSubmit(false)
      }

      return e
    }

    return {}
  }, [Submit])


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
        <Text style={styles.h1}>Create account</Text>
        <Text style={styles.h2}>Sign up to continue</Text>
      </View>


      {/* Fields */}
      <View style={styles.field_content}>
        {/* Email */}
        <Field label={'Email'} placeholder={'email@address.com'} value={Email} error={errors?.email} labelStyle={styles.field_label} setState={setEmail} onTextChange={onTextChange}/>

        {/* Password */}
        <Field label={'Password'} placeholder={'********'} info={'Must have at least 8 characters'} value={Password} error={errors?.password} labelStyle={styles.field_label} secureTextEntry={true} setState={setPassword} onTextChange={onTextChange}/>

        {/* Confirm Password */}
        <Field label={'Confirm Password'} placeholder={'********'} value={ConfirmPassword} error={errors?.confirmedPassword} labelStyle={styles.field_label} secureTextEntry={true} setState={setConfirmPassword} onTextChange={onTextChange}/>

        <BoolField 
          text={'I agree to the Terms and Conditions'} 
          value={Terms} setState={setTerms} 
          error={errors?.terms} 
          onValueChange={onTextChange}
          trackColor={{ false: '#767577', true: '#08F' }}
        />
      </View>


      {/* Footer */}
      <View style={styles.footer}>
        <ActionButton text={'Create Account'} onPress={() => {
          setSubmit(true)
        }}/>
        <Text style={styles.footer_text}>Already have an account? <Link to="#" action={StackActions.replace('Login')} style={styles.link}>Login</Link></Text>
      </View>

    </View>
  )
}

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

