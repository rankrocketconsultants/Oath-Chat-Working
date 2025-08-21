import React, { useMemo } from 'react';
import { View, Text, SectionList } from 'react-native';
import { useTheme } from '../../theme/Theme';
import { useApp } from '../../contexts/AppContext';
import TaskCard from '../../components/TaskCard';

function dateKey(iso: string){ const d = new Date(iso); return d.toLocaleDateString([], { weekday:'long', month:'short', day:'numeric' }); }
function timeLabel(iso: string){ return new Date(iso).toLocaleTimeString([], { hour:'numeric', minute:'2-digit' }); }

export default function CalendarScreen(){
  const { colors, type } = useTheme();
  const { state, dispatch } = useApp();

  const sections = useMemo(()=>{
    const withDate = state.tasks.filter(t => !!t.datetime);
    withDate.sort((a,b) => new Date(a.datetime!).getTime() - new Date(b.datetime!).getTime());
    const map = new Map<string, typeof withDate>();
    withDate.forEach(t => {
      const key = dateKey(t.datetime!);
      const arr = (map.get(key) || []);
      arr.push(t);
      map.set(key, arr);
    });
    return Array.from(map.entries()).map(([title,data]) => ({ title, data }));
  }, [state.tasks]);

  return (
    <View style={{ flex:1, backgroundColor: colors.bg, padding:16, paddingTop:24 }}>
      <Text style={{ color: colors.textPrimary, fontSize: type.h2, fontWeight:'700', marginBottom:8 }}>Calendar</Text>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={{ color: colors.textSecondary, marginTop:16, marginBottom:8 }}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <TaskCard
            title={item.title}
            subtitle={item.note}
            timeLabel={ item.datetime ? timeLabel(item.datetime) : undefined }
            completed={item.completed}
            onToggle={() => dispatch({ type:'TOGGLE_TASK', id:item.id })}
            onLongPress={() => dispatch({ type:'DELETE_TASK', id:item.id })}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={<View style={{ paddingTop:24 }}><Text style={{ color: colors.textTertiary }}>No scheduled items.</Text></View>}
        contentContainerStyle={{ paddingBottom:24 }}
      />
    </View>
  );
}
