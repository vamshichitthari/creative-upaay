import React from 'react';
import { Home, MessageSquare, CheckSquare, Users, Settings } from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: MessageSquare, label: 'Messages' },
    { icon: CheckSquare, label: 'Tasks' },
    { icon: Users, label: 'Members' },
    { icon: Settings, label: 'Settings' },
  ];

  const projects = [
    { name: 'Mobile App', active: true, color: 'bg-green-500' },
    { name: 'Website Redesign', active: false, color: 'bg-orange-500' },
    { name: 'Design System', active: false, color: 'bg-gray-400' },
    { name: 'Wireframes', active: false, color: 'bg-gray-400' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          <span className="font-semibold text-gray-900">Project M.</span>
        </div>
      </div>
      
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.label}>
              <button
                className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                  item.active
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                } w-full text-left`}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
        
        <div className="mt-8">
          <h3 className="px-3 text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
            MY PROJECTS
          </h3>
          <ul className="space-y-1">
            {projects.map((project) => (
              <li key={project.name}>
                <button
                  className={`flex items-center px-3 py-2 rounded-lg text-sm ${
                    project.active
                      ? 'bg-gray-100 text-gray-900 font-medium'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  } w-full text-left`}
                >
                  <div className={`w-2 h-2 rounded-full mr-3 ${project.color}`}></div>
                  {project.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      
      <div className="p-4">
        <div className="bg-yellow-50 rounded-lg p-4">
          <div className="flex items-center justify-center w-12 h-12 bg-yellow-200 rounded-lg mx-auto mb-3">
            <span className="text-2xl">💡</span>
          </div>
          <h4 className="text-sm font-medium text-center mb-2">Thoughts Time</h4>
          <p className="text-xs text-gray-600 text-center mb-3">
            We don't have any notice for you, till then you can share your thoughts with your peers.
          </p>
          <button className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
            Write a message
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;