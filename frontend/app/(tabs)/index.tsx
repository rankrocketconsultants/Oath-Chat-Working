import React, { useMemo, useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

import GlassInput from '../../components/GlassInput';
import Segmented from '../../components/Segmented';
import TaskCard from '../../components/TaskCard';
import SideMenu from '../../components/SideMenu';

import { useTheme } from '../../theme/Theme';
import { useApp } from '../../contexts/AppContext';

export default function TasksScreen() {
  const { colors, type, layout } = useTheme();
  const { state, dispatch } = useApp();
  const router = useRouter();

  const [val, setVal] = useState('');
  const [tab, setTab] = useState<'today'|'upcoming'|'later'>('today');
  const [menu, setMenu] = useState(false);
  const seeded = useRef(false);

  // Seed demo tasks once if none exist (keeps behavior intact for users with saved data)
  useEffect(() => {
    if (state.loaded && !seeded.current && state.tasks.length === 0) {
      const now = new Date();
      const toISO = (h: number, m: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0).toISOString();
      const demo = [
        { id: String(Date.now()+1), title: 'Finish econ assignment', type:'task' as const, priority:'today' as const, completed:false, datetime: toISO(9,0), note:'Draft introduction' },
        { id: String(Date.now()+2), title: 'Call plumber', type:'task' as const, priority:'today' as const, completed:false },
        { id: String(Date.now()+3), title: 'Plan Italy trip', type:'task' as const, priority:'today' as const, completed:false, datetime: toISO(15,0), note:'Create itinerary' }
      ];
      demo.forEach(task => dispatch({ type:'ADD_TASK', task }));
      seeded.current = true;
    }
  }, [state.loaded, state.tasks.length]);

  const tasks = useMemo(() => state.tasks.filter(t => t.priority === tab), [state.tasks, tab]);

  function addTask() {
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
      {/* Header with hamburger */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ flex: 1, color: colors.textPrimary, fontSize: type.h1, fontWeight: '700' }}>Oath</Text>
        <Pressable onPress={() => setMenu(true)} hitSlop={12} style={{ padding: 6, borderRadius: layout.radius.md }}>
          <Ionicons name="menu" size={24} color={colors.textSecondary} />
        </Pressable>
      </View>

      <GlassInput value={val} onChangeText={setVal} onSubmit={addTask} placeholder="What do you need to do?" onMicPress={() => {}} />

      <View style={{ height: 14 }} />
      <Segmented
        options={['Today','Upcoming','Later']}
        value={tab === 'today' ? 'Today' : tab === 'upcoming' ? 'Upcoming' : 'Later'}
        onChange={(v) => setTab(v.toLowerCase() as any)}
      />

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

      {/* Side Menu Overlay */}
      <SideMenu
        visible={menu}
        onClose={() => setMenu(false)}
        onNavigate={(route) => { setMenu(false); router.replace(route as any); }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ screen: { flex: 1 } });