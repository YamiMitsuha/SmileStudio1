import { useState, useEffect } from 'react'
import { ActivityIndicator, ActivityIndicatorComponent, Platform, TouchableOpacity, TextInput } from 'react-native'
import { supabase } from '../lib/supabase'
import { StyleSheet, View, Alert, Dimensions, Image, Text, ScrollView } from 'react-native'
import { Button, Input } from '@rneui/themed'
import { Session } from '@supabase/supabase-js'
import { LinearGradient } from 'expo-linear-gradient'
import { useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons'



export default function Account({ session }: { session: Session }) {
  const screenWidth = Dimensions.get('window').width
  const [loading, setLoading] = useState(true)
  const [username, setUsername] = useState('')
  const [website, setWebsite] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [moved, setMoved] = useState(false)
  const [mobilemoved, mobilesetMoved] = useState(false)
  const [expanded, setExpanded] = useState(true)
  const [userCount, setUserCount] = useState<number | null>(null);
  const { width, height } = useWindowDimensions();
  const isMobile = width < 480;
  const isTablet = width >= 480 && width < 768;
  const isDesktop = width >= 768;
  const screenHeight = Dimensions.get('window').height;

  

  const offset = moved ? -310 : 0
  const moboffset = moved ? -370 : 0
    const mobbutoffset = moved ? -310 : 0

  useEffect(() => {
    if (session) getProfile()
  }, [session])

  useEffect(() => {
  async function loadUserCount() {
    try {
      const { count, error } = await supabase
        .from('profiles')  // or 'auth.users' if you have access
        .select('*', { count: 'exact', head: true });
      if (error) throw error;
      setUserCount(count ?? 0);
    } catch (error) {
      console.error('Failed to fetch user count:', error);
    }
  }
  loadUserCount();
}, []);

useEffect(() => {
  if (isMobile) {
    setMoved(true)       // hide glider visually
    setExpanded(true)    // ensure full dashboard width
  }
}, [])

  async function getProfile() {
    try {
      setLoading(true)
      if (!session?.user) throw new Error('No user on the session!')

      const { data, error, status } = await supabase
        .from('profiles')
        .select(`username, website, avatar_url`)
        .eq('id', session?.user.id)
        .single()

      if (error && status !== 406) throw error

      if (data) {
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      if (error instanceof Error) Alert.alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function updateProfile({
    username,
    website,
    avatar_url,
  }: {
    username: string
    website: string
    avatar_url: string
  }) {
    try {
      setLoading(true)
      if (!session?.user) throw new Error('No user on the session!')

      const updates = {
        id: session?.user.id,
        username,
        website,
        avatar_url,
        updated_at: new Date(),
      }

      const { error } = await supabase.from('profiles').upsert(updates)
      if (error) throw error
    } catch (error) {
      if (error instanceof Error) Alert.alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        console.error('Sign out error:', error.message)
        Alert.alert('Sign out failed', error.message)
      } else {
        if (Platform.OS === 'web') {
          localStorage.removeItem('supabase.auth.token')
          location.reload()
        }
        console.log('Signed out successfully')
      }
    } catch (err) {
      console.error('Unexpected error on sign out:', err)
    }
  }

  return (
    <LinearGradient
      colors={['#ffffffff', '#6ce2ffff']}
      style={{ 
        flex: 1, justifyContent: 'center',
        flexDirection: isMobile ? 'column' : 'row',
        width: isMobile ? '100%' : isTablet ? '100%' : '100%',
        padding: isMobile ? 10 : isTablet ? 30 : 50,
        position: 'relative',
        
      }}
    >
      {/* Glider Panel */}
      <LinearGradient
        style={{ ...styles.glider,  bottom: 0, left: 0, top: 0, transform: [{ translateX: isMobile ? mobbutoffset : offset }], position: 'absolute'}}
        colors={['#00FFFF', '#98FF98']}
      >
      <View style={{flex: 1}}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}> 
        <Image
          source={require('../assets/favicon.ico.png')}
          style={styles.logo}
        />

        <Text style={{fontWeight: 'bold', fontSize: 30, marginTop: -40, marginBottom: 30, color: 'white', }}>SMILE STUDIO</Text>

        <View style={{ ...styles.container, width: '100%' }}>
          <Text style={{fontWeight: 'bold', fontSize: 20, color: 'white', textAlign: 'center', marginBottom: 4}}>Welcome Back!</Text>
            <TextInput
              style={{...styles.contentsmenu, outlineWidth: 0, width: 250 }}
              placeholder="WELCOME BACK"
              value={session?.user?.email}
              editable={false}
            />
            <TextInput
              style={{...styles.contentsmenu, outlineWidth: 0, width: '100%' }}
              placeholder="Username"
              value={username}
              onChangeText={setUsername}
            />
            <TextInput
              style={{...styles.contentsmenu, outlineWidth: 0, width: '100%' }}
              placeholder="Website"
              value={website}
              onChangeText={setWebsite}
            />

            <TouchableOpacity
              onPress={() => updateProfile({ username, website, avatar_url: avatarUrl })}
              style={styles.mar2}
              disabled={loading}
            >
              {
                loading ? <ActivityIndicator animating color={"black"}/> : <Text>Update</Text>
              }
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.mar2}
              disabled={loading}
            >
              {
                loading ? <ActivityIndicator animating color={"black"}/> : <Text>Clinics</Text>
              }
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.mar2}
              disabled={loading}
            >
              {
                loading ? <ActivityIndicator animating color={"black"}/> : <Text>Patients</Text>
              }
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.mar2}
              disabled={loading}
            >
              {
                loading ? <ActivityIndicator animating color={"black"}/> : <Text>Team</Text>
              }
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSignOut}
              style={styles.mar2}
              disabled={loading}
            >
              {
                loading ? <ActivityIndicator animating color={"black"}/> : <Text>Signout</Text>
              }
            </TouchableOpacity>

        </View>
        </ScrollView>
      </View>
                               {/* Toggle Button */}
      <View
          style={[
              styles.toggleButtonWrapper,
              {
                height: 60,
                position: 'absolute',
                left: 330,
                zIndex: 10,
                
              },
            ]}
          >
        <TouchableOpacity
          style={{ width: 50, height: 50, backgroundColor: 'rgba(86, 187, 255, 1)', alignItems: 'center', justifyContent: 'center', borderRadius: 10,

            shadowColor: "#00000045",
            shadowRadius: 2,
            shadowOffset: { width: 2, height: 2 },
            zIndex: 10,
          }} // 👈 Match wrapper
          onPress={() => {
            setMoved((prev) => !prev)
            setExpanded((prev) => !prev)
          }}
          disabled={loading}
        >
          {moved ? <MaterialIcons name="keyboard-arrow-right" size={34} color="black" /> : <MaterialIcons name="keyboard-arrow-left" size={34} color="black" />}
        </TouchableOpacity>
      </View>
      </LinearGradient>

     

      {/* Dashboard */}
      <View style={{ flex: 1, position: 'relative'}}>
        <View style={[styles.dashboard, { width: !isDesktop ? '95%' : expanded ? '75%' : '95%'}]}>
          <View style={styles.cardRow}>
            <View style={styles.card}>
                <Text style={{ fontWeight: 'bold', fontSize: 50, textAlign: 'center'}}>
                  {userCount !== null ? userCount : '...'}
                </Text>
                <Text style={{ textAlign: 'center', marginTop: 6, fontSize: 25 }}>
                  TOTAL PATIENTS
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={{ fontWeight: 'bold', fontSize: 50, textAlign: 'center'}}>
                  0
                </Text>
                <Text style={{ textAlign: 'center', marginTop: 6, fontSize: 25 }}>
                  CLINIC DATABASE
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={{ textAlign: 'center', marginTop: 6, fontSize: 25, color: '#ff0b0bff' }}>
                  TO BE ADDED
                </Text>
            </View>
          </View>
          <View style={styles.infoSection}>
            <Text style={styles.infoText}>Further information can go here. (to be designed) </Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {},
  glider: {
    position: 'absolute',
    flex: 1,
    padding: 60,
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 30,
    zIndex: 2,               // Make it higher than dashboard
    elevation: 5,    
  },
  toggleButtonWrapper: {
    position: 'absolute',
    left: 0,
    top: 50,
    zIndex: 5,
    height: 20,
    overflow: 'hidden'
  },
  dashboard: {
    position: 'absolute',
    zIndex: 0,
    right: 11,
    height: '90%',
    marginTop: 40,
    padding: 14,
    shadowColor: "#00000045",
    shadowRadius: 2,
    shadowOffset: { width: 4, height: 4 },
    backgroundColor: '#fff',
    borderRadius: 12,
    justifyContent: 'flex-end',
  },
  mar2: {
    shadowColor: "#00000045",
    shadowRadius: 2,
    shadowOffset: { width: 2, height: 2 },
    zIndex: 1,
    padding: 14,
    textAlign: 'center',
    marginTop: 30,
    width: '100%',
    marginBottom: 10,
    borderRadius: 3,
    fontWeight: 'bold',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(86, 187, 255, 1)',
    borderColor: 'rgba(0, 0, 0, 1)',
  },
  contentsmenu: {
    shadowColor: "#00000045",
    shadowRadius: 2,
    shadowOffset: { width: 2, height: 2 },
    borderRadius: 3,
    borderColor: 'rgba(0, 0, 0, 1)',
    width: '100%',
    padding: 5,
    textAlign: 'center',
    marginBottom: 15,
    backgroundColor: 'rgba(163, 255, 202, 1)',
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    marginBottom: 50,
    resizeMode: 'contain',
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    flexWrap: 'nowrap',
    width: '100%',
    paddingHorizontal: 8,
    height: '30%',
  },
  card: {
    flex: 1,
    marginHorizontal: 8,
    height: '100%',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    justifyContent: 'center', // Center vertically
    alignItems: 'center',     // Center horizontally
  },
  infoSection: {
    flex: 1,
    padding: 16,
    backgroundColor: '#e6f7ff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#b3e5fc',
    marginHorizontal: 8,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  checkboxLabel: {
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
})
