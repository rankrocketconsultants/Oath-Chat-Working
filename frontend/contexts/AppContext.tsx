import React, { createContext, useContext, useEffect, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type TaskType = 'task' | 'event' | 'reminder';
export interface Task {
  id: string;
  title: string;
  type: TaskType;
  datetime?: string; // ISO
  note?: string;
  priority: 'today' | 'upcoming' | 'later';
  completed: boolean;
}
interface AppState { tasks: Task[]; loaded: boolean; }
type Action =
  | { type: 'ADD_TASK'; task: Task }
  | { type: 'TOGGLE_TASK'; id: string }
  | { type: 'DELETE_TASK'; id: string }
  | { type: 'LOAD'; state: AppState };

const initial: AppState = { tasks: [], loaded: false };
const Ctx = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null);

function reducer(state: AppState, a: Action): AppState {
  switch (a.type) {
    case 'ADD_TASK': return { ...state, tasks: [...state.tasks, a.task] };
    case 'TOGGLE_TASK': return { ...state, tasks: state.tasks.map(t => t.id === a.id ? { ...t, completed: !t.completed } : t) };
    case 'DELETE_TASK': return { ...state, tasks: state.tasks.filter(t => t.id !== a.id) };
    case 'LOAD': return { ...a.state, loaded: true };
    default: return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('OATH_STATE');
        dispatch({ type: 'LOAD', state: raw ? JSON.parse(raw) : initial });
      } catch { dispatch({ type: 'LOAD', state: initial }); }
    })();
  }, []);

  useEffect(() => { if (state.loaded) AsyncStorage.setItem('OATH_STATE', JSON.stringify(state)); }, [state]);

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}
export function useApp() { const v = useContext(Ctx); if (!v) throw new Error('useApp outside provider'); return v; }