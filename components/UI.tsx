import React from 'react';
import { View, ScrollView, Text, TextInput, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { C } from '../constants/theme';
export function Screen({children,scroll=true,style}:{children:React.ReactNode;scroll?:boolean;style?:any}) {
 return scroll
  ? <ScrollView style={[styles.screen,style]} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">{children}</ScrollView>
  : <View style={[styles.screen,style]}>{children}</View>;
}
export function H1({children}:{children:React.ReactNode}){return <Text style={styles.h1}>{children}</Text>}
export function H2({children}:{children:React.ReactNode}){return <Text style={styles.h2}>{children}</Text>}
export function Muted({children}:{children:React.ReactNode}){return <Text style={styles.muted}>{children}</Text>}
export function Card({children,style}:{children:React.ReactNode;style?:ViewStyle}){return <View style={[styles.card,style]}>{children}</View>}
export function Button({title,onPress,secondary=false,disabled=false}:{title:string;onPress:()=>void;secondary?:boolean;disabled?:boolean}){return <Pressable disabled={disabled} onPress={onPress} style={({pressed})=>[styles.button,secondary&&styles.secondary,disabled&&{opacity:.45},pressed&&{opacity:.8}]}><Text style={[styles.buttonText,secondary&&{color:C.navy}]}>{title}</Text></Pressable>}
export function Field({label,value,onChangeText,placeholder,multiline=false,keyboardType}:{label:string;value:string;onChangeText:(v:string)=>void;placeholder?:string;multiline?:boolean;keyboardType?:any}) {
 return <View style={{gap:6}}><Text style={styles.label}>{label}</Text><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#A4ADA4" multiline={multiline} keyboardType={keyboardType} style={[styles.input,multiline&&{minHeight:92,textAlignVertical:'top'}]}/></View>
}
export function Chip({label,active,onPress}:{label:string;active:boolean;onPress:()=>void}){return <Pressable onPress={onPress} style={[styles.chip,active&&styles.chipActive]}><Text style={[styles.chipText,active&&{color:'#fff'}]}>{label}</Text></Pressable>}
export function PillarPicker({value,onChange,items}:{value:string;onChange:(v:any)=>void;items:string[]}){return <View style={styles.wrap}>{items.map(i=><Chip key={i} label={i} active={value===i} onPress={()=>onChange(i)}/>)}</View>}
export const styles=StyleSheet.create({
 screen:{flex:1,backgroundColor:C.bg},content:{padding:18,paddingBottom:36,gap:16},
 h1:{fontSize:28,fontWeight:'800',color:C.navy,letterSpacing:-.5},h2:{fontSize:17,fontWeight:'800',color:C.navy},
 muted:{fontSize:13,color:C.muted,lineHeight:19},card:{backgroundColor:C.card,borderRadius:18,padding:16,gap:12,borderWidth:1,borderColor:C.line},
 button:{backgroundColor:C.green,borderRadius:13,paddingVertical:14,paddingHorizontal:16,alignItems:'center',justifyContent:'center'},
 secondary:{backgroundColor:C.skyPale,borderWidth:1,borderColor:'#CBEAFF'},buttonText:{color:'#fff',fontSize:14,fontWeight:'800'},
 label:{fontSize:13,fontWeight:'700',color:C.navy},input:{borderWidth:1,borderColor:C.line,backgroundColor:'#fff',borderRadius:12,paddingHorizontal:13,paddingVertical:12,fontSize:15,color:C.navy},
 chip:{paddingHorizontal:12,paddingVertical:9,borderRadius:22,borderWidth:1,borderColor:C.line,backgroundColor:'#fff'},chipActive:{backgroundColor:C.green,borderColor:C.green},chipText:{fontSize:12,fontWeight:'700',color:C.navy},wrap:{flexDirection:'row',flexWrap:'wrap',gap:8}
});
