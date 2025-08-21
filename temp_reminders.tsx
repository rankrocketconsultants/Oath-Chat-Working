import React, { useEffect, useMemo, useRef } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useTheme } from '../../theme/Theme';
import { useApp } from '../../contexts/AppContext';
import TaskCard from '../../components/TaskCard';

export default function RemindersScreen(){
  const { colors, type } = useTheme();
  const { state, dispatch } = useApp();
  const seeded = useRef(false);

  // Seed a sample reminder once if none exist, to showcase the screen
  useEffect(()=>{
    const hasReminder = state.tasks.some(t => t.type === 'reminder');
    if(state.loaded && !seeded.current && !hasReminder){
      const demo = [
        { id:String(Date.now()+101), title:'Pay credit card bill', type:'reminder' as const, priority:'upcoming' as const, completed:false, note:'Tomorrow 3pm' },
        { id:String(Date.now()+102), title:'Call Mom', type:'reminder' as const, priority:'later' as const, completed:false }
      ];
      demo.forEach(task => dispatch({ type:'ADD_TASK', task }));
      seeded.current = true;
    }
  }, [state.loaded]);

  // Consider a "reminder" any item explicitly typed as such OR items without a datetime
  const reminders = useMemo(()=> state.tasks.filter(t => t.type === 'reminder' || !t.datetime), [state.tasks]);

  return (
    <View style={{ flex:1, backgroundColor: colors.bg, padding:16, paddingTop:24 }}>
      <Text style={{ color: colors.textPrimary, fontSize:22, fontWeight:'700', marginBottom:8 }}>Reminders</Text>
      <FlatList
        data={reminders}
        keyExtractor={(i)=>i.id}
        ItemSeparatorComponent={()=> <View style={{ height:12 }} />}
        renderItem={({item})=> (
          <TaskCard
            title={item.title}
            subtitle={item.note}
            timeLabel={ item.datetime ? new Date(item.datetime).toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}) : undefined }
            completed={item.completed}
            onToggle={()=>dispatch({ type:'TOGGLE_TASK', id:item.id })}
            onLongPress={()=>dispatch({ type:'DELETE_TASK', id:item.id })}
          />
        )}
        ListEmptyComponent={<View style={{ paddingTop:24 }}><Text style={{ color:colors.textTertiary }}>No reminders yet.</Text></View>}
        contentContainerStyle={{ paddingBottom:24 }}
      />
    </View>
  );
}