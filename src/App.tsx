import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Board from './components/Board';

function App() {
  return (
    <Provider store={store}>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <Board />
        </div>
      </div>
    </Provider>
  );
}

export default App;