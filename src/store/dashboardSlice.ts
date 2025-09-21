import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DashboardState, Task, Column } from '../types';

const initialColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    count: 4,
    tasks: [
      {
        id: '1',
        title: 'Brainstorming',
        description: 'Brainstorming brings team members diverse experience into play.',
        priority: 'Low',
        comments: 12,
        files: 0,
        users: ['user1', 'user2', 'user3'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        title: 'Research',
        description: 'User research helps you to create an optimal product for users.',
        priority: 'High',
        comments: 10,
        files: 3,
        users: ['user1', 'user2'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        title: 'Wireframes',
        description: 'Low fidelity wireframes include the most basic content and visuals.',
        priority: 'High',
        comments: 0,
        files: 0,
        users: ['user1'],
        createdAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: 'progress',
    title: 'On Progress',
    count: 3,
    tasks: [
      {
        id: '4',
        title: 'Brainstorming',
        description: 'Brainstorming brings team members diverse experience into play.',
        priority: 'Low',
        comments: 12,
        files: 0,
        users: ['user1', 'user2', 'user3'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '5',
        title: 'Brainstorming',
        description: 'Brainstorming brings team members diverse experience into play.',
        priority: 'Low',
        comments: 12,
        files: 0,
        users: ['user1', 'user2', 'user3'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '6',
        title: 'Brainstorming',
        description: 'Brainstorming brings team members diverse experience into play.',
        priority: 'Low',
        comments: 12,
        files: 0,
        users: ['user1', 'user2', 'user3'],
        createdAt: new Date().toISOString(),
      }
    ]
  },
  {
    id: 'done',
    title: 'Done',
    count: 2,
    tasks: [
      {
        id: '7',
        title: 'Brainstorming',
        description: 'Brainstorming brings team members diverse experience into play.',
        priority: 'Completed',
        comments: 12,
        files: 0,
        users: ['user1', 'user2', 'user3'],
        createdAt: new Date().toISOString(),
      },
      {
        id: '8',
        title: 'Design System',
        description: 'It just needs to adapt the UI from what you did before',
        priority: 'Completed',
        comments: 12,
        files: 0,
        users: ['user1', 'user2'],
        createdAt: new Date().toISOString(),
      }
    ]
  }
];

const loadStateFromStorage = (): DashboardState => {
  try {
    const serializedState = localStorage.getItem('dashboardState');
    if (serializedState === null) {
      return {
        columns: initialColumns,
        filter: 'all',
        searchTerm: ''
      };
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return {
      columns: initialColumns,
      filter: 'all',
      searchTerm: ''
    };
  }
};

const initialState: DashboardState = loadStateFromStorage();

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<{ columnId: string; task: Omit<Task, 'id'> }>) => {
      const { columnId, task } = action.payload;
      const column = state.columns.find(col => col.id === columnId);
      if (column) {
        const newTask: Task = {
          ...task,
          id: Date.now().toString(),
        };
        column.tasks.push(newTask);
        column.count = column.tasks.length;
      }
      localStorage.setItem('dashboardState', JSON.stringify(state));
    },
    moveTask: (state, action: PayloadAction<{ taskId: string; fromColumnId: string; toColumnId: string }>) => {
      const { taskId, fromColumnId, toColumnId } = action.payload;
      
      const fromColumn = state.columns.find(col => col.id === fromColumnId);
      const toColumn = state.columns.find(col => col.id === toColumnId);
      
      if (fromColumn && toColumn) {
        const taskIndex = fromColumn.tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
          const [task] = fromColumn.tasks.splice(taskIndex, 1);
          
          if (toColumnId === 'done') {
            task.priority = 'Completed';
          }
          
          toColumn.tasks.push(task);
          fromColumn.count = fromColumn.tasks.length;
          toColumn.count = toColumn.tasks.length;
        }
      }
      localStorage.setItem('dashboardState', JSON.stringify(state));
    },
    setFilter: (state, action: PayloadAction<string>) => {
      state.filter = action.payload;
      localStorage.setItem('dashboardState', JSON.stringify(state));
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      localStorage.setItem('dashboardState', JSON.stringify(state));
    },
    reorderTasks: (state, action: PayloadAction<{ columnId: string; startIndex: number; endIndex: number }>) => {
      const { columnId, startIndex, endIndex } = action.payload;
      const column = state.columns.find(col => col.id === columnId);
      
      if (column) {
        const [removed] = column.tasks.splice(startIndex, 1);
        column.tasks.splice(endIndex, 0, removed);
      }
      localStorage.setItem('dashboardState', JSON.stringify(state));
    }
  }
});

export const { addTask, moveTask, setFilter, setSearchTerm, reorderTasks } = dashboardSlice.actions;
export default dashboardSlice.reducer;