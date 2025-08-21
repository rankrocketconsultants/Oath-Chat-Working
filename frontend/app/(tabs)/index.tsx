import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import GlassInput from '../../components/GlassInput';
import Segmented from '../../components/Segmented';
import TaskCard from '../../components/TaskCard';
import { useTheme } from '../../theme/Theme';
import { useApp } from '../../contexts/AppContext';

export default function TasksScreen() {
  const { colors, type } = useTheme();
  const { state, dispatch } = useApp();
  const [val, setVal] = useState('');
  const [tab, setTab] = useState<'today'|'upcoming'|'later'>('today');

  const tasks = useMemo(() => state.tasks.filter(t => t.priority === tab), [state.tasks, tab]);

  function add() {
    const title = val.trim();
    if (!title) return;
    dispatch({ type: 'ADD_TASK', task: {
      id: String(Date.now()),
      title,
      type: 'task',
      priority: tab,
      completed: false,
      datetime: undefined,
      note: tab === 'today' ? 'Draft introduction' : undefined
    }});
    setVal('');
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg, paddingHorizontal: 16, paddingTop: 24 }]}>
      <Text style={{ color: colors.textPrimary, fontSize: type.h1, fontWeight: '700', marginBottom: 16 }}>Oath</Text>

      <GlassInput value={val} onChangeText={setVal} onSubmit={add} placeholder="What do you need to do?" onMicPress={() => {}} />

      <View style={{ height: 14 }} />
      <Segmented options={['Today','Upcoming','Later']} value={
        tab === 'today' ? 'Today' : tab === 'upcoming' ? 'Upcoming' : 'Later'
      } onChange={(v) => setTab(v.toLowerCase() as any)} />

      <View style={{ height: 16 }} />
      <FlatList
        data={tasks}
        keyExtractor={(i) => i.id}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        renderItem={({ item }) => (
          <TaskCard
            title={item.title}
            subtitle={item.note}
            timeLabel={item.datetime ? new Date(item.datetime).toLocaleTimeString([], {hour:'numeric', minute:'2-digit'}) : undefined}
            completed={item.completed}
            onToggle={() => dispatch({ type: 'TOGGLE_TASK', id: item.id })}
            onLongPress={() => dispatch({ type: 'DELETE_TASK', id: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={{ paddingTop: 40 }}>
            <Text style={{ color: colors.textTertiary }}>No tasks here yet. Add one above.</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}
const styles = StyleSheet.create({ screen: { flex: 1 } });