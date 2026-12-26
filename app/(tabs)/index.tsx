import React,{useMemo} from 'react';
import { View,Text,Pressable } from 'react-native';
import { useApp } from '../../context/AppContext';
import { Screen,H1,H2,Muted,Card } from '../../components/UI';
import { C,pillars } from '../../constants/theme';
import { dateKey } from '../../utils/dates';
import * as Haptics from 'expo-haptics';
export default function Home(){
 const a=useApp(); const today=dateKey(new Date()); const checked=a.checkins[today]||[];
 const todayHabits=a.habits.filter(h=>{const d=new Date(`${today}T12:00:00`).getDay(); return h.frequency==='Daily'||(h.frequency==='Weekdays'&&d>=1&&d<=5)||(h.frequency==='Weekly'&&d===1)||(h.frequency==='Custom days'&&h.days.includes(d));});
 const tasks=a.tasks.filter(t=>t.date===today); const done=tasks.filter(t=>t.done).length;
 const scores=pillars.map(p=>a.assessments[p]||0).filter(n=>n>0); const avg=scores.length?scores.reduce((x,y)=>x+y,0)/scores.length:0;
 return <Screen>
  <View style={{gap:4}}><Text style={{fontWeight:'800',color:C.green,letterSpacing:1}}>ARGON · RAISING BALANCED GIANTS</Text><H1>Hello{a.name?`, ${a.name}`:''}.</H1><Muted>{a.theme||'Make this a year of intentional growth.'}</Muted></View>
  <Card style={{backgroundColor:C.navy,borderColor:C.navy}}>
   <Text style={{color:C.sky,fontWeight:'800'}}>YOUR 2027 VISION</Text>
   <Text style={{fontSize:17,lineHeight:25,color:'#fff',fontWeight:'700'}}>{a.vision||'Your vision begins with a clear picture of the person you want to become.'}</Text>
   <Muted>Keep your daily actions connected to what matters most.</Muted>
  </Card>
  <View style={{flexDirection:'row',gap:10}}>
   <Card style={{flex:1}}><Text style={{fontSize:27,fontWeight:'900',color:C.green}}>{checked.length}/{todayHabits.length}</Text><Text style={{fontWeight:'700',color:C.navy}}>Habits today</Text><Muted>Recurring habits</Muted></Card>
   <Card style={{flex:1}}><Text style={{fontSize:27,fontWeight:'900',color:C.green}}>{done}/{tasks.length}</Text><Text style={{fontWeight:'700',color:C.navy}}>Tasks done</Text><Muted>Today's tasks</Muted></Card>
  </View>
  <Card><H2>Today's habits</H2>{todayHabits.length===0?<Muted>Add recurring habits in Planner to start building consistency.</Muted>:todayHabits.map(h=><Pressable key={h.id} onPress={()=>{a.toggleHabit(h.id,today);Haptics.selectionAsync();}} style={{flexDirection:'row',alignItems:'center',gap:12,paddingVertical:8}}><View style={{width:25,height:25,borderRadius:8,borderWidth:1.5,borderColor:checked.includes(h.id)?C.green:C.line,backgroundColor:checked.includes(h.id)?C.green:'#fff',alignItems:'center',justifyContent:'center'}}>{checked.includes(h.id)&&<Text style={{color:'#fff',fontWeight:'900'}}>✓</Text>}</View><View style={{flex:1}}><Text style={{fontWeight:'700',color:C.navy}}>{h.title}</Text><Muted>{h.pillar} · {h.frequency}</Muted></View></Pressable>)}</Card>
  <Card><View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}><H2>All-round growth</H2><Text style={{fontWeight:'900',fontSize:20,color:C.green}}>{avg?`${Math.round(avg*10)}%`:'—'}</Text></View><Muted>{scores.length?`Based on ${scores.length} pillar assessments out of 7.`:'Complete your seven-pillar assessment in Growth.'}</Muted><View style={{height:8,backgroundColor:C.skyPale,borderRadius:9,overflow:'hidden'}}><View style={{height:8,width:`${avg*10}%`,backgroundColor:C.green,borderRadius:9}}/></View></Card>
  <Card><H2>Keep the journey moving</H2><Muted>Plan your week, set milestones and reflect on the growth that matters.</Muted><Text style={{color:C.green,fontWeight:'800'}}>Assess → Envision → Set Goals → Plan → Act → Reflect → Grow</Text></Card>
 </Screen>
}
