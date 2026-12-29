import React from 'react';
import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {COLORS} from '../../src/theme';
const icons:Record<string,[keyof typeof Ionicons.glyphMap,keyof typeof Ionicons.glyphMap]>={index:['leaf-outline','leaf'],nutrients:['stats-chart-outline','stats-chart'],search:['search-outline','search'],profile:['person-circle-outline','person-circle']};
export default function TabsLayout(){return <Tabs screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:COLORS.green,tabBarInactiveTintColor:COLORS.muted,tabBarStyle:{position:'absolute',left:14,right:14,bottom:8,height:62,borderRadius:21,borderWidth:1,borderColor:COLORS.line,backgroundColor:COLORS.card,elevation:8,paddingBottom:7,paddingTop:5},tabBarLabelStyle:{fontSize:9,fontWeight:'700'},tabBarIcon:({focused,color})=><Ionicons name={icons[route.name]?.[focused?1:0]||'ellipse-outline'} size={19} color={color}/>})}><Tabs.Screen name="index" options={{title:'Today'}}/><Tabs.Screen name="nutrients" options={{title:'Nutrients'}}/><Tabs.Screen name="search" options={{title:'Search'}}/><Tabs.Screen name="profile" options={{title:'Profile'}}/></Tabs>}
