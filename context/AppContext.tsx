import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pillar, pillars } from '../constants/theme';
import { dateKey, monthKey } from '../utils/dates';

export type Frequency = 'Daily'|'Weekdays'|'Weekly'|'Custom days';
export type Habit = {id:string; title:string; pillar:Pillar; frequency:Frequency; days:number[]; createdAt:string};
export type Task = {id:string; title:string; date:string; pillar:Pillar; done:boolean};
export type Goal = {id:string; title:string; pillar:Pillar; target:string; done:boolean};
export type Milestone = {id:string; title:string; quarter:'Q1'|'Q2'|'Q3'|'Q4'; pillar:Pillar; dueDate:string; done:boolean};
export type Review = {id:string; month:string; wins:string; lessons:string; neglected:string; next:string; createdAt:string};
export type WeeklyPlan = {id:string; weekStart:string; focus:string; priorities:string[]; reflection:string};
export type JournalEntry = {id:string; date:string; title:string; body:string};
type State = {
  loaded:boolean; onboardingCompleted:boolean; name:string; theme:string; vision:string;
  habits:Habit[]; checkins:Record<string,string[]>; tasks:Task[]; goals:Goal[];
  milestones:Milestone[]; reviews:Review[]; weeklyPlans:WeeklyPlan[];
  journal:JournalEntry[]; assessments:Record<string,number>;
};
const initial:State = {loaded:false,onboardingCompleted:false,name:'',theme:'',vision:'',habits:[],checkins:{},tasks:[],goals:[],milestones:[],reviews:[],weeklyPlans:[],journal:[],assessments:{}};
type Ctx = State & {
  finishOnboarding:(name:string,theme:string,vision:string)=>void; updateProfile:(name:string,theme:string)=>void;
  setVision:(v:string)=>void; addHabit:(h:Omit<Habit,'id'|'createdAt'>)=>void; toggleHabit:(habitId:string,date:string)=>void; deleteHabit:(id:string)=>void;
  addTask:(t:Omit<Task,'id'|'done'>)=>void; toggleTask:(id:string)=>void; deleteTask:(id:string)=>void;
  addGoal:(g:Omit<Goal,'id'|'done'>)=>void; toggleGoal:(id:string)=>void; deleteGoal:(id:string)=>void;
  addMilestone:(m:Omit<Milestone,'id'|'done'>)=>void; toggleMilestone:(id:string)=>void; deleteMilestone:(id:string)=>void;
  saveReview:(r:Omit<Review,'id'|'createdAt'>)=>void; saveWeeklyPlan:(p:Omit<WeeklyPlan,'id'>)=>void;
  addJournal:(e:Omit<JournalEntry,'id'>)=>void; deleteJournal:(id:string)=>void; setAssessment:(p:Pillar,n:number)=>void;
};
const AppContext = createContext<Ctx|null>(null);
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
export function AppProvider({children}:{children:React.ReactNode}) {
  const [s,setS] = useState<State>(initial);
  useEffect(()=>{ (async()=>{try{const raw=await AsyncStorage.getItem('argon-state-v1'); if(raw){const parsed=JSON.parse(raw); setS({...initial,...parsed,loaded:true});} else setS({...initial,loaded:true});}catch{setS({...initial,loaded:true});}})(); },[]);
  useEffect(()=>{if(s.loaded){const {loaded,...persisted}=s; AsyncStorage.setItem('argon-state-v1',JSON.stringify(persisted)).catch(()=>{});}},[s]);
  const api:Ctx = useMemo(()=>({
    ...s,
    finishOnboarding:(name,theme,vision)=>setS(x=>({...x,name:name.trim(),theme:theme.trim(),vision:vision.trim(),onboardingCompleted:true})),
    updateProfile:(name,theme)=>setS(x=>({...x,name:name.trim(),theme:theme.trim()})),
    setVision:(vision)=>setS(x=>({...x,vision})),
    addHabit:(h)=>setS(x=>({...x,habits:[...x.habits,{...h,id:uid(),createdAt:new Date().toISOString()}]})),
    toggleHabit:(habitId,date)=>setS(x=>{const ids=x.checkins[date]||[]; return {...x,checkins:{...x.checkins,[date]:ids.includes(habitId)?ids.filter(i=>i!==habitId):[...ids,habitId]}};}),
    deleteHabit:(id)=>setS(x=>({...x,habits:x.habits.filter(h=>h.id!==id)})),
    addTask:(t)=>setS(x=>({...x,tasks:[...x.tasks,{...t,id:uid(),done:false}]})),
    toggleTask:(id)=>setS(x=>({...x,tasks:x.tasks.map(t=>t.id===id?{...t,done:!t.done}:t)})),
    deleteTask:(id)=>setS(x=>({...x,tasks:x.tasks.filter(t=>t.id!==id)})),
    addGoal:(g)=>setS(x=>({...x,goals:[...x.goals,{...g,id:uid(),done:false}]})),
    toggleGoal:(id)=>setS(x=>({...x,goals:x.goals.map(g=>g.id===id?{...g,done:!g.done}:g)})),
    deleteGoal:(id)=>setS(x=>({...x,goals:x.goals.filter(g=>g.id!==id)})),
    addMilestone:(m)=>setS(x=>({...x,milestones:[...x.milestones,{...m,id:uid(),done:false}]})),
    toggleMilestone:(id)=>setS(x=>({...x,milestones:x.milestones.map(m=>m.id===id?{...m,done:!m.done}:m)})),
    deleteMilestone:(id)=>setS(x=>({...x,milestones:x.milestones.filter(m=>m.id!==id)})),
    saveReview:(r)=>setS(x=>({...x,reviews:[...x.reviews.filter(v=>v.month!==r.month),{...r,id:uid(),createdAt:new Date().toISOString()}]})),
    saveWeeklyPlan:(p)=>setS(x=>({...x,weeklyPlans:[...x.weeklyPlans.filter(v=>v.weekStart!==p.weekStart),{...p,id:uid()}]})),
    addJournal:(e)=>setS(x=>({...x,journal:[{...e,id:uid()},...x.journal]})),
    deleteJournal:(id)=>setS(x=>({...x,journal:x.journal.filter(e=>e.id!==id)})),
    setAssessment:(p,n)=>setS(x=>({...x,assessments:{...x.assessments,[p]:n}}))
  }),[s]);
  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}
export const useApp = () => {const v=useContext(AppContext); if(!v)throw new Error('useApp must be inside AppProvider'); return v;};
export const allPillars = pillars;
