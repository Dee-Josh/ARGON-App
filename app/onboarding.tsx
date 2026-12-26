import React,{useState} from 'react';
import { View, Text, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { useApp } from '../context/AppContext';
import { C } from '../constants/theme';
import { Screen,H1,Muted,Card,Field,Button } from '../components/UI';
export default function Onboarding(){
 const {finishOnboarding}=useApp(); const [step,setStep]=useState(0); const [name,setName]=useState(''); const [theme,setTheme]=useState(''); const [vision,setVision]=useState('');
 const next=()=>{if(step<2)setStep(step+1);else{finishOnboarding(name,theme,vision);router.replace('/(tabs)');}};
 return <KeyboardAvoidingView style={{flex:1,backgroundColor:C.bg}} behavior={Platform.OS==='ios'?'padding':undefined}><Screen>
  <Text style={{fontWeight:'900',fontSize:14,color:C.green,letterSpacing:2}}>ARGON · 2027</Text>
  <H1>{['Welcome to your year of growth.','Give your year a theme.','Describe the person you are becoming.'][step]}</H1>
  <Muted>Raising Balanced Giants. Build a year around intentional, all-round growth.</Muted>
  <Card>
   <Text style={{color:C.green,fontWeight:'800'}}>STEP {step+1} OF 3</Text>
   {step===0?<Field label="What should we call you?" value={name} onChangeText={setName} placeholder="Your name"/>:step===1?<Field label="Your 2027 theme" value={theme} onChangeText={setTheme} placeholder="e.g. Intentional Growth"/>:<Field label="Your personal vision for 2027" value={vision} onChangeText={setVision} placeholder="By the end of 2027, I want to become..." multiline/>}
   <Button title={step===2?'Create my growth space':'Continue'} onPress={next} disabled={step===0&&!name.trim()}/>
   {step>0&&<Button title="Back" secondary onPress={()=>setStep(step-1)}/>}
  </Card>
  <Muted>You can edit your vision and profile at any time. Your information is stored locally on this device.</Muted>
 </Screen></KeyboardAvoidingView>
}
