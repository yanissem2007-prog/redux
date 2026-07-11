import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  filter: 'all', // 'all' | 'done' | 'not-done'
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(description) {
        return {
          payload: {
            id: nanoid(),
            description,
            isDone: false,
          },
        };
      },
    },
    editTask(state, action) {
      const { id, description } = action.payload;
      const task = state.items.find((item) => item.id === id);
      if (task) {
        task.description = description;
      }
    },
    toggleTask(state, action) {
      const task = state.items.find((item) => item.id === action.payload);
      if (task) {
        task.isDone = !task.isDone;
      }
    },
    deleteTask(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setFilter(state, action) {
      state.filter = action.payload;
    },
  },
});

export const { addTask, editTask, toggleTask, deleteTask, setFilter } = tasksSlice.actions;

export const selectFilter = (state) => state.tasks.filter;

export const selectVisibleTasks = (state) => {
  const { items, filter } = state.tasks;
  if (filter === 'done') return items.filter((task) => task.isDone);
  if (filter === 'not-done') return items.filter((task) => !task.isDone);
  return items;
};

export default tasksSlice.reducer;
