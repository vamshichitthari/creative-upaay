import React, { useState } from 'react';
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { moveTask, reorderTasks } from '../store/dashboardSlice';
import Column from './Column';
import AddTaskModal from './AddTaskModal';

const Board: React.FC = () => {
  const dispatch = useAppDispatch();
  const { columns, filter, searchTerm } = useAppSelector(state => state.dashboard);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState('todo');

  const filteredColumns = columns.map(column => ({
    ...column,
    tasks: column.tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (filter === 'all') return matchesSearch;
      if (filter === 'priority') return matchesSearch && (task.priority === 'High' || task.priority === 'Medium');
      if (filter === 'high') return matchesSearch && task.priority === 'High';
      if (filter === 'completed') return matchesSearch && task.priority === 'Completed';
      
      return matchesSearch;
    })
  }));

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (destination.droppableId === source.droppableId && destination.index === source.index) {
      return;
    }

    if (source.droppableId === destination.droppableId) {
      dispatch(reorderTasks({
        columnId: source.droppableId,
        startIndex: source.index,
        endIndex: destination.index
      }));
    } else {
      dispatch(moveTask({
        taskId: draggableId,
        fromColumnId: source.droppableId,
        toColumnId: destination.droppableId
      }));
    }
  };

  const handleAddTaskToColumn = (columnId: string) => {
    setSelectedColumnId(columnId);
    setIsAddTaskModalOpen(true);
  };

  return (
    <>
      <div className="flex-1 p-6">
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-3 gap-6">
            {filteredColumns.map((column) => (
              <Column
                key={column.id}
                column={column}
                onAddTask={() => handleAddTaskToColumn(column.id)}
              />
            ))}
          </div>
        </DragDropContext>
      </div>
      
      <AddTaskModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        defaultColumnId={selectedColumnId}
      />
    </>
  );
};

export default Board;