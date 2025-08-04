import React, { useState } from 'react'
import { Alert, StyleSheet, View, AppState, ScrollView, useWindowDimensions } from 'react-native'
import { supabase } from '../lib/supabase'
import { setStatusBarBackgroundColor, StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions } from 'react-native';
import Checkbox from 'expo-checkbox'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import {
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
  Button,
} from 'react-native';

// Tells Supabase Auth to continuously refresh the session automatically if
// the app is in the foreground. When this is added, you will continue to receive
// `onAuthStateChange` events with the `TOKEN_REFRESHED` or `SIGNED_OUT` event
// if the user's session is terminated. This should only be registered once.
AppState.addEventListener('change', (state) => {
  if (state === 'active') {
    supabase.auth.startAutoRefresh()
  } else {
    supabase.auth.stopAutoRefresh()
  }
})



export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [isChecked, setChecked] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const {width} = useWindowDimensions();
  
  const handleSubmit = () => {
    if (rememberMe) {
      Alert.alert('Success', 'You accepted the terms.');
    } else {
      Alert.alert('Error', 'Please accept the Terms and Conditions.');
    }}



  async function signInWithEmail() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) Alert.alert(error.message)
    setLoading(false)
  }

  async function signUpWithEmail() {
    setLoading(true)
    const {
      data: { session },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
    })

    if (error) Alert.alert(error.message)
    if (!session) Alert.alert('Please check your inbox for email verification!')
    setLoading(false)
  }

  return (

    <LinearGradient
      colors={['#00FFFF', '#98FF98']}
      style={[styles.container]}
    >
        <ScrollView style={{flex: 1}} automaticallyAdjustKeyboardInsets>
                <View style={{
                    width: "100%",
                    maxWidth: 500,
                    marginHorizontal: "auto",
                }}>
                <Image
                    source={require('../assets/favicon.ico.png')}
                    style={styles.logo}
                />

                <Text style={styles.welcome}>SMILE STUDIO</Text>
                <Text style={styles.welcome2}>Grin Creators</Text>

                  
                <View style={{
                  ...styles.container,
                }}>
                  <Text style={{
                      fontSize: 15,
                      fontWeight: 'bold',
                      color: '#ffffffff',
                      alignSelf: 'flex-start',
                      marginBottom: 10,
                      letterSpacing: 1,
                  }}>EMAIL</Text>
                <View style={{
                    ...styles.verticallySpaced,
                    flexDirection: 'row',
                    height: 60,
                    alignItems: 'center',
                    gap: 5,
                }}>
                    <MaterialIcons name='email' size={24} color={"white"} />
                    <TextInput style={{
                        backgroundColor: "#00000000",
                        outlineWidth: 0,
                        width: '100%',
                        height: 40,
                    }}

                    onChangeText={(text) => setEmail(text)}
                    value={email}
                    placeholder="JuanDelaCruz@address.com"
                    autoCapitalize={'none'}
                    placeholderTextColor={'rgba(133, 133, 133, 1)'}
                    />
                </View>

                

                <Text style={{
                      fontSize: 15,
                      fontWeight: 'bold',
                      color: '#ffffffff',
                      alignSelf: 'flex-start',
                      marginBottom: 10,
                      letterSpacing: 1,
                  }}>PASSWORD</Text>
                <View style={{
                    ...styles.verticallySpaced,
                    flexDirection: 'row',
                    height: 60,
                    alignItems: 'center',
                    gap: 5,
                    }}>
                    <MaterialIcons name='email' size={24} color={"white"} />
                    <TextInput style={{
                        backgroundColor: "#00000000",
                        outlineWidth: 0,
                        width: '100%',
                        height: 40,
                    }}
                    onChangeText={(text) => setPassword(text)}
                    value={password}
                    secureTextEntry={true}
                    placeholder="Password"
                    autoCapitalize={'none'}
                    placeholderTextColor={'rgba(133, 133, 133, 1)'}
                    />
                    <View style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          marginTop: 100,
                          marginHorizontal: 20,
                    }}>
                    </View>
                </View>
                      <View style={styles.checkboxRow}>
                        <Checkbox
                          value={rememberMe}
                          onValueChange={setRememberMe}
                          color={rememberMe ? '#003cffff' : undefined}
                        />
                        <Text style={{
                            fontSize: 15,
                            fontWeight: 'bold',
                            color: '#ffffffff',
                            letterSpacing: 1,
                            marginLeft: 8,
                        }}>Terms and Conditions</Text>
                      </View>
                
                        

                <View style={styles.verticallySpaced}>
                    <TouchableOpacity style={{backgroundColor: (email === "" || password === "" || !rememberMe) ? 'rgba(143, 143, 143, 0)' : 'rgba(0, 206, 221, 1)', borderRadius: 10, alignItems: 'center', justifyContent: 'center', padding: 15}} disabled={loading || !rememberMe || email === ""} onPress={signInWithEmail}>
                        <Text style={{fontWeight: 'bold', color: 'rgba(0, 64, 182, 1)'}}>
                            SIGN IN
                        </Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.verticallySpaced}>
                    <TouchableOpacity style={{backgroundColor: 'rgba(0, 206, 221, 1)', borderRadius: 10, alignItems: 'center', justifyContent: 'center', padding: 15}} disabled={loading} onPress={signUpWithEmail}>
                        <Text style={{fontWeight: 'bold', color: 'rgba(0, 64, 182, 1)'}}>
                            SIGN UP
                        </Text>
                    </TouchableOpacity>
                </View>
                    <Text style={{
                            textAlign: 'center',
                            fontSize: 14,
                            color: '#ffffffff',
                            textDecorationLine: 'underline',
                            fontWeight: 'bold',
                    }}>Forgot Password?</Text>
                    <Text style={{
                            textAlign: 'center',
                            fontSize: 14,
                            color: '#ffffffff',
                            textDecorationLine: 'underline',
                            fontWeight: 'bold',
                    }}>Register a Clinic here!</Text>
                </View>
                <StatusBar style="auto" />
            </View>
        </ScrollView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:20,
    paddingTop: Platform.OS === 'android' ? 60 : 100,
  },
  welcome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffffff',
    alignSelf: 'center',
    marginBottom: 10,
    letterSpacing: 1,
  },
  welcome2: {
    fontSize: 18,
    color: '#afafafff',
    alignSelf: 'center',
    marginBottom: -20,
    letterSpacing: 1,
    lineHeight: 0,
  },
  verticallySpaced: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ffffffff',
    color: '#fff',
    marginBottom: 15,
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 20,
    resizeMode: 'contain',
  },
  email: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 20,
    backgroundColor: 'transparent',
    shadowColor: '#00FFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  fakeCheckboxContainer: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#ffffffff',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fakeCheckbox: {
    width: 16,
    height: 16,
    backgroundColor: 'transparent',
  },
  checkedBox: {
    backgroundColor: '#003cffff',
  },
    checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 15,
  },
    forgot: {
    marginTop: 5,
    color: '#155e80ff',
    fontSize: 12,
    alignSelf: 'flex-end',
  },

})