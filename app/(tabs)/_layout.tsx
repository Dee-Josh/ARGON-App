import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { C } from '../../constants/theme';
export default function TabLayout(){return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:C.green,tabBarInactiveTintColor:C.muted,tabBarStyle:{height:64,paddingTop:7,paddingBottom:8,backgroundColor:'#fff',borderTopColor:C.line},tabBarLabelStyle:{fontSize:10,fontWeight:'700'}}}>
 <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:({color,size})=><Ionicons name="home-outline" color={color} size={size}/>}}/>
 <Tabs.Screen name="planner" options={{title:'Planner',tabBarIcon:({color,size})=><Ionicons name="calendar-outline" color={color} size={size}/>}}/>
 <Tabs.Screen name="growth" options={{title:'Growth',tabBarIcon:({color,size})=><Ionicons name="leaf-outline" color={color} size={size}/>}}/>
 <Tabs.Screen name="journal" options={{title:'Journal',tabBarIcon:({color,size})=><Ionicons name="book-outline" color={color} size={size}/>}}/>
 <Tabs.Screen name="profile" options={{title:'Profile',tabBarIcon:({color,size})=><Ionicons name="person-outline" color={color} size={size}/>}}/>
 </Tabs>}
