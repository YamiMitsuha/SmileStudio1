import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import Account from './components/Account'
import Signup from './components/Signup'
import { View } from 'react-native'
import { Session } from '@supabase/supabase-js'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'


export default function App() {
  const [session, setSession] = useState<Session | null>(null)

    useEffect(() => {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session) // ← this should become null after sign out
      })


    // Set up a single listener for auth state changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      console.log("Session after auth state change:", session)
      setSession(session)
    })

    // Clean up the listener on unmount
    return () => {
      listener?.subscription.unsubscribe()
    }
  }, [])

  return (
    <View style={{ flex: 1 }}>
      {session && session.user ? (
        <Account key={session.user.id} session={session} />
      ) : (
        <Auth />
      )}
    </View>
  )
}
