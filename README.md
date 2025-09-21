# Creative Upaay Dashboard - Kanban Task Management

A beautiful and functional Kanban-style dashboard built for the Creative Upaay Full Stack Development Assignment. This project replicates the provided Figma design with complete task management functionality.

## 🚀 Features

### Core Functionalities
- **Task Management**: Add, move, and organize tasks across three columns (To Do, In Progress, Done)
- **Drag & Drop**: Intuitive drag-and-drop functionality for moving tasks between columns
- **Advanced Filtering**: Multiple filter options including priority levels, completion status, and search functionality
- **State Persistence**: All data persists in Local Storage across browser sessions
- **Responsive Design**: Fully responsive layout that works on all device sizes

### Technical Implementation
- **Framework**: React.js with TypeScript
- **State Management**: Redux Toolkit for centralized state management
- **UI Library**: Tailwind CSS for styling
- **Drag & Drop**: React Beautiful DnD for smooth drag-and-drop interactions
- **Storage**: Local Storage integration for data persistence

## 🎨 Design Features

The dashboard closely matches the provided Figma design with:
- Clean, modern interface with purple accent colors
- Three-column Kanban layout (To Do, On Progress, Done)
- Task cards with priority indicators, user avatars, and interaction counts
- Sidebar navigation with project management features
- Header with search, filtering, and user management
- Responsive grid system for different screen sizes



2. Install dependencies:
npm install
```

3. Start the development server:
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📱 Usage

### Adding Tasks
- Click the "Add Task" button in the header or the "+" icon in any column
- Fill in the task details (title, description, priority, column)
- Submit to create the task

### Moving Tasks
- **Drag & Drop**: Drag tasks between columns for intuitive movement
- **Context Menu**: Click the three dots on any task card to access move options
- Tasks automatically update their status when moved to "Done"

### Filtering & Search
- **Search Bar**: Use the search bar to find tasks by title or description
- **Filter Dropdown**: Click the "Filter" button to access multiple filter options:
  - All Tasks: Show all tasks
  - High & Medium Priority: Show only high and medium priority tasks
  - High Priority Only: Show only high priority tasks
  - Completed Tasks: Show only completed tasks
- **Date Filter**: Click the "Today" button to access date-based filtering options
- All filtering happens in real-time

### Data Persistence
- All tasks and application state automatically save to Local Storage
- Data persists across browser sessions and page refreshes

## 🏗️ Project Structure

```

## 🔧 Technical Decisions

### State Management
- **Redux Toolkit**: Chosen for its simplified Redux usage and excellent TypeScript support
- **Local Storage Integration**: Automatic persistence without external dependencies
- **Immutable Updates**: Using Redux Toolkit's Immer for clean state updates

### Styling Approach
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Component-based Styling**: Each component contains its styling logic
- **Responsive Design**: Mobile-first approach with appropriate breakpoints

### Drag & Drop Implementation
- **React Beautiful DnD**: Smooth, accessible drag-and-drop functionality
- **Visual Feedback**: Cards rotate and show shadows when dragging
- **Column Highlighting**: Drop zones highlight when dragging over them

## 🎯 Assignment Requirements Completed

✅ **UI Implementation**: Pixel-perfect replication of the Figma design  
✅ **Task Management**: Add tasks with dynamic names and descriptions  
✅ **Task Movement**: Move tasks between columns with multiple methods  
✅ **Advanced Filtering**: Multiple filter criteria including priority and completion status  
✅ **State Management**: Redux implementation with Local Storage persistence  
✅ **Drag & Drop**: Smooth drag-and-drop functionality (Optional feature completed)  
✅ **Code Quality**: Clean, maintainable code with proper TypeScript typing  
✅ **Responsive Design**: Works perfectly on all device sizes  

## 🚀 Deployment

The application is ready for deployment on any static hosting service:

### Build for Production
```bash
npm run build
```

### Deployment Platforms
- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect GitHub repository for automatic deployment
- **GitHub Pages**: Use the built files in the `dist` folder

## 🔮 Future Enhancements

Potential improvements for future versions:
- Task due dates and calendar integration
- Team member assignment and notifications
- Task categories and custom labels
- Dark mode theme support
- Real-time collaboration features
- Export functionality (PDF, CSV)

## 📋 Features Demonstration

### Interactive Elements
- **Search Functionality**: Real-time search across task titles and descriptions
- **Filter Dropdown**: Multiple filtering options with visual feedback
- **Date Selector**: Time-based filtering options
- **Add Task Modal**: Complete form with validation
- **Drag & Drop**: Smooth task movement between columns
- **Task Actions**: Context menu for task management
- **Responsive Navigation**: Collapsible sidebar for mobile devices

### Data Management
- **Persistent Storage**: All changes saved automatically to Local Storage
- **State Synchronization**: Real-time updates across all components
- **Task Counting**: Dynamic task counts in column headers
- **Priority Management**: Visual priority indicators with color coding

## 📄 License

This project is created for the Creative Upaay Full Stack Development Assignment and is for educational/evaluation purposes.

## 👨‍💻 Developer Notes

Built with attention to detail and modern web development best practices for the Creative Upaay Full Stack Development Assignment. The implementation focuses on:

- **Performance**: Optimized React components with proper memoization
- **Accessibility**: Keyboard navigation and screen reader support
- **User Experience**: Intuitive interactions with visual feedback
- **Code Quality**: TypeScript for type safety and maintainable code structure
- **Design Fidelity**: Precise implementation of the provided Figma design

The project demonstrates proficiency in React.js, Redux state management, modern CSS with Tailwind, and advanced UI interactions including drag-and-drop functionality.