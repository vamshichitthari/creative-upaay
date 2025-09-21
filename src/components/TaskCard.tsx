import React, { useState } from 'react';
import { MessageCircle, Paperclip, MoreHorizontal } from 'lucide-react';
import { Task } from '../types';
import { useAppDispatch } from '../hooks/redux';
import { moveTask } from '../store/dashboardSlice';

interface TaskCardProps {
  task: Task;
  columnId: string;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, columnId }) => {
  const dispatch = useAppDispatch();
  const [showActions, setShowActions] = useState(false);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-pink-100 text-pink-700';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'Low':
        return 'bg-blue-100 text-blue-700';
      case 'Completed':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const handleMoveTask = (toColumnId: string) => {
    if (toColumnId !== columnId) {
      dispatch(moveTask({ taskId: task.id, fromColumnId: columnId, toColumnId }));
    }
    setShowActions(false);
  };

  const userAvatars = [
    'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=24&h=24&fit=crop&crop=face',
    'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=24&h=24&fit=crop&crop=face',
    'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=24&h=24&fit=crop&crop=face',
  ];

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
        <div className="relative">
          <button
            onClick={() => setShowActions(!showActions)}
            className="text-gray-400 hover:text-gray-600"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
          {showActions && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              <button
                onClick={() => handleMoveTask('todo')}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                disabled={columnId === 'todo'}
              >
                Move to To Do
              </button>
              <button
                onClick={() => handleMoveTask('progress')}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                disabled={columnId === 'progress'}
              >
                Move to Progress
              </button>
              <button
                onClick={() => handleMoveTask('done')}
                className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                disabled={columnId === 'done'}
              >
                Move to Done
              </button>
            </div>
          )}
        </div>
      </div>
      
      <h3 className="font-semibold text-gray-900 mb-2">{task.title}</h3>
      <p className="text-sm text-gray-600 mb-4">{task.description}</p>
      
      <div className="flex justify-between items-center">
        <div className="flex -space-x-2">
          {userAvatars.slice(0, task.users.length).map((avatar, index) => (
            <img
              key={index}
              className="w-6 h-6 rounded-full border-2 border-white"
              src={avatar}
              alt={`User ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="flex items-center space-x-3 text-xs text-gray-500">
          <div className="flex items-center">
            <MessageCircle className="w-4 h-4 mr-1" />
            {task.comments} comments
          </div>
          <div className="flex items-center">
            <Paperclip className="w-4 h-4 mr-1" />
            {task.files} files
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;