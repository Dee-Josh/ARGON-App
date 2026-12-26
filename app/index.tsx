import React from 'react';
import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { C } from '../constants/theme';
export default function Index(){const {loaded,onboardingCompleted}=useApp(); if(!loaded)return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:C.bg}}><ActivityIndicator color={C.green}/></View>; return <Redirect href={onboardingCompleted?"/(tabs)":"/onboarding/splash"}/>;}
