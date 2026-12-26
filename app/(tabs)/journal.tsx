import React,{useState} from 'react';
import { View,Text,Pressable } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Screen,H1,H2,Muted,Card,Field,Button } from '../../components/UI';
import { C } from '../../constants/theme';
import { dateKey } from '../../utils/dates';
export default function Journal(){
 const a=useApp(); const [title,setTitle]=useState(''); const [body,setBody]=useState('');
 const save=()=>{if(!body.trim())return;a.addJournal({date:dateKey(new Date()),title:title.trim()||'Reflection',body});setTitle('');setBody('');};
 return <Screen><H1>Journal</H1><Muted>Capture your thoughts, lessons, gratitude and moments of growth.</Muted>
 <Card><H2>New entry</H2><Field label="Title" value={title} onChangeText={setTitle} placeholder="Give this reflection a title"/><Field label="Your thoughts" value={body} onChangeText={setBody} placeholder="What is on your mind?" multiline/><Button title="Save journal entry" onPress={save} disabled={!body.trim()}/></Card>
 {a.journal.map(e=><Card key={e.id}><View style={{flexDirection:'row',justifyContent:'space-between'}}><H2>{e.title}</H2><Pressable onPress={()=>a.deleteJournal(e.id)}><Text style={{color:C.danger,fontWeight:'700'}}>Delete</Text></Pressable></View><Muted>{e.date}</Muted><Text style={{color:C.navy,lineHeight:22}}>{e.body}</Text></Card>)}
 {a.journal.length===0&&<Muted>Your journal entries will appear here.</Muted>}</Screen>
}
