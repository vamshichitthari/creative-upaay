import React from 'react';
import { Plus } from 'lucide-react';
import { Droppable, Draggable } from 'react-beautiful-dnd';
import { Column as ColumnType } from '../types';
import TaskCard from './TaskCard';

interface ColumnProps {
  column: ColumnType;
  onAddTask: () => void;
}

const Column: React.FC<ColumnProps> = ({ column, onAddTask }) => {
  const getColumnColor = (columnId: string) => {
    switch (columnId) {
      case 'todo':
        return 'border-blue-500';
      case 'progress':
        return 'border-orange-500';
      case 'done':
        return 'border-green-500';
      default:
        return 'border-gray-300';
    }
  };

  return (
    <div className="flex-1">
      <div className={`border-t-4 ${getColumnColor(column.id)} bg-gray-50 rounded-t-lg p-4`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <h2 className="font-semibold text-gray-900">{column.title}</h2>
            <span className="ml-2 px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
              {column.count}
            </span>
          </div>
          <button
            onClick={onAddTask}
            className="text-gray-400 hover:text-gray-600"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        
        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`space-y-3 min-h-[200px] ${
                snapshot.isDraggingOver ? 'bg-blue-50' : ''
              }`}
            >
              {column.tasks.map((task, index) => (
                <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={snapshot.isDragging ? 'rotate-2 shadow-lg' : ''}
                    >
                      <TaskCard task={task} columnId={column.id} />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  );
};

export default Column;