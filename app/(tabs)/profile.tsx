import React,{useState} from 'react';
import { Text,Alert } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Screen,H1,H2,Muted,Card,Field,Button } from '../../components/UI';
import { C,pillars } from '../../constants/theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
export default function Profile(){
 const a=useApp(); const [name,setName]=useState(a.name); const [theme,setTheme]=useState(a.theme);
 const reset=()=>Alert.alert('Reset ARGON data?','This permanently clears the information stored on this device.',[{text:'Cancel',style:'cancel'},{text:'Reset',style:'destructive',onPress:async()=>{await AsyncStorage.removeItem('argon-state-v1');router.replace('/onboarding');}}]);
 return <Screen><H1>Profile</H1><Muted>Your personal growth space and app preferences.</Muted>
 <Card><H2>Your details</H2><Field label="Name" value={name} onChangeText={setName} placeholder="Your name"/><Field label="2027 theme" value={theme} onChangeText={setTheme} placeholder="Your theme"/><Button title="Save profile" onPress={()=>a.updateProfile(name,theme)}/></Card>
 <Card><H2>ARGON · Raising Balanced Giants</H2><Text style={{color:C.navy,lineHeight:22}}>A personal all-round growth companion built around seven pillars: {pillars.join(', ')}.</Text><Muted>Version 1.0 · Local-first MVP</Muted></Card>
 <Card><H2>Your data</H2><Muted>Your planner information is stored locally on this device using AsyncStorage. It is not synced to an account or cloud service. Clearing app data or uninstalling may remove it.</Muted><Button title="Reset all local data" secondary onPress={reset}/></Card>
 </Screen>
}
