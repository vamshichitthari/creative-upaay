import React, { useState } from 'react';
import { Search, Calendar, Share, MoreHorizontal, Filter, Plus, ChevronDown } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setFilter, setSearchTerm } from '../store/dashboardSlice';
import AddTaskModal from './AddTaskModal';

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const { filter, searchTerm } = useAppSelector(state => state.dashboard);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);

  const handleFilterChange = (newFilter: string) => {
    dispatch(setFilter(newFilter));
    setShowFilterDropdown(false);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const userAvatars = [
    'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face',
    'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face',
    'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face',
    'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face',
  ];

  return (
    <>
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search for anything..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Calendar className="w-5 h-5 text-gray-500" />
            <div className="w-5 h-5 text-gray-500">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div className="flex items-center">
              <img
                className="w-8 h-8 rounded-full"
                src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=32&h=32&fit=crop&crop=face"
                alt="Profile"
              />
              <div className="ml-2 text-sm">
                <div className="font-medium">Palak Jain</div>
                <div className="text-gray-500">Rajasthan, India</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              Mobile App
              <div className="ml-2 flex space-x-1">
                <div className="w-4 h-4 text-gray-400">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                  </svg>
                </div>
                <div className="w-4 h-4 text-gray-400">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.50-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
                  </svg>
                </div>
              </div>
            </h1>
            <div className="mt-2 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium inline-block">
              Rohan Kaligotla
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center text-purple-600 hover:text-purple-700">
              <Plus className="w-4 h-4 mr-1" />
              Invite
            </button>
            <div className="flex -space-x-2">
              {userAvatars.map((avatar, index) => (
                <img
                  key={index}
                  className="w-8 h-8 rounded-full border-2 border-white"
                  src={avatar}
                  alt={`Team member ${index + 1}`}
                />
              ))}
              <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                +2
              </div>
            </div>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg flex items-center">
              <Share className="w-4 h-4 mr-2" />
              Share
            </button>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="mt-4 flex items-center space-x-4">
          <div className="relative">
            <button
              onClick={() => setShowFilterDropdown(!showFilterDropdown)}
              className="flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
              <ChevronDown className="w-4 h-4 ml-2" />
            </button>
            {showFilterDropdown && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => handleFilterChange('all')}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    filter === 'all' ? 'bg-purple-50 text-purple-700' : 'text-gray-700'
                  }`}
                >
                  All Tasks
                </button>
                <button
                  onClick={() => handleFilterChange('priority')}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    filter === 'priority' ? 'bg-purple-50 text-purple-700' : 'text-gray-700'
                  }`}
                >
                  High & Medium Priority
                </button>
                <button
                  onClick={() => handleFilterChange('high')}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    filter === 'high' ? 'bg-purple-50 text-purple-700' : 'text-gray-700'
                  }`}
                >
                  High Priority Only
                </button>
                <button
                  onClick={() => handleFilterChange('completed')}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                    filter === 'completed' ? 'bg-purple-50 text-purple-700' : 'text-gray-700'
                  }`}
                >
                  Completed Tasks
                </button>
              </div>
            )}
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowDateDropdown(!showDateDropdown)}
              className="flex items-center px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Today
              <ChevronDown className="w-4 h-4 ml-2" />
            </button>
            {showDateDropdown && (
              <div className="absolute top-full left-0 mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Today
                </button>
                <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  This Week
                </button>
                <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  This Month
                </button>
                <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  All Time
                </button>
              </div>
            )}
          </div>
          
          <button
            onClick={() => setIsAddTaskModalOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </button>
        </div>
      </div>
      
      <AddTaskModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
      />
    </>
  );
};

export default Header;