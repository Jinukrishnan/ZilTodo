# 📝 Todo Application

A modern, feature-rich Todo application built with React, TypeScript, and Vite. This application demonstrates advanced React patterns, drag-and-drop functionality, theme switching, and persistent storage.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new todo items with validation
- ✅ **Edit Tasks** - Inline editing with double-click or keyboard shortcuts
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Mark Complete** - Toggle task completion status
- ✅ **Filter Tasks** - View all, active, or completed tasks
- ✅ **Task Statistics** - Display remaining and completed task counts

### Advanced Features
- 🎨 **Light/Dark Mode** - Toggle between light and dark themes
- 🖱️ **Drag & Drop** - Reorder tasks by dragging them
- 💾 **Persistent Storage** - All data saved to localStorage
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- ♿ **Accessibility** - Full keyboard navigation and ARIA labels
- 🎯 **Form Validation** - Real-time validation with error messages

### Technical Features
- 🔧 **TypeScript** - Full type safety throughout the application
- ⚡ **React Hooks** - Modern React patterns with custom hooks
- 🎭 **Context API** - Theme management with React Context
- 🎨 **CSS Variables** - Dynamic theming with CSS custom properties
- 📦 **Modular Architecture** - Clean, maintainable code structure

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd todo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## 🛠️ Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint for code quality checks

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── TodoApp.tsx      # Main application component
│   ├── TodoItem.tsx     # Individual todo item component
│   ├── DraggableTodoItem.tsx  # Drag-and-drop todo item
│   └── ThemeToggle.tsx  # Theme switcher component
├── contexts/            # React contexts
│   └── ThemeContext.tsx # Theme management context
├── hooks/              # Custom React hooks
│   ├── useTodos.ts     # Todo state management
│   └── useValidation.ts # Form validation logic
├── types/              # TypeScript type definitions
│   └── Todo.ts        # Todo-related interfaces
├── App.tsx            # Root application component
├── App.css           # Global styles and theming
└── main.tsx          # Application entry point
```

## 🎨 Theme System

The application supports both light and dark themes:

- **Light Theme**: Clean, professional appearance with black text
- **Dark Theme**: Modern dark interface with proper contrast
- **Theme Persistence**: User preference saved in localStorage
- **Smooth Transitions**: CSS transitions between theme changes

## 🖱️ Drag & Drop

Tasks can be reordered using drag-and-drop:

- **Drag Handle**: Look for the `⋮⋮` icon on each task
- **Visual Feedback**: Items show opacity and rotation during drag
- **Keyboard Support**: Full accessibility with keyboard navigation
- **Smooth Animations**: Professional drag-and-drop experience

## 📱 Responsive Design

The application is fully responsive:

- **Desktop**: Full-featured experience with all controls visible
- **Tablet**: Optimized layout with stacked elements
- **Mobile**: Touch-friendly interface with large buttons and inputs

## 🔧 Technical Implementation

### State Management
- **React Hooks**: useState, useEffect, useCallback for optimal performance
- **Custom Hooks**: useTodos and useValidation for reusable logic
- **Context API**: Theme management with React Context

### TypeScript
- **Full Type Safety**: All components and functions are typed
- **Interface Definitions**: Clear type definitions for all data structures
- **Generic Types**: Reusable type patterns throughout the codebase

### Performance Optimizations
- **Memoization**: useCallback for preventing unnecessary re-renders
- **Efficient Updates**: Optimized state updates and DOM manipulation
- **Lazy Loading**: Components loaded only when needed

## 🎯 Usage Examples

### Adding a Task
1. Type your task in the input field
2. Click the ➕ button or press Enter
3. The task will be added to your list

### Editing a Task
1. Double-click on any task text
2. Make your changes
3. Press Enter to save or Escape to cancel

### Reordering Tasks
1. Click and hold the `⋮⋮` drag handle
2. Drag the task to your desired position
3. Release to drop the task

### Switching Themes
1. Click the 🌙/☀️ button in the header
2. The entire application will switch themes
3. Your preference is automatically saved

## 🧪 Testing

The application includes comprehensive testing considerations:

- **Form Validation**: Real-time validation with user feedback
- **Error Handling**: Graceful error handling for all operations
- **Accessibility**: Full keyboard navigation and screen reader support
- **Cross-browser**: Tested on modern browsers

## 📦 Dependencies

### Core Dependencies
- **React 19.1.1** - UI library
- **React DOM 19.1.1** - DOM rendering
- **TypeScript** - Type safety

### Development Dependencies
- **Vite 7.1.7** - Build tool and dev server
- **ESLint** - Code linting
- **@dnd-kit/core** - Drag and drop functionality
- **@dnd-kit/sortable** - Sortable lists
- **@dnd-kit/utilities** - Drag and drop utilities

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

The built files will be in the `dist/` directory and can be deployed to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** - For the amazing React library
- **Vite Team** - For the fast build tool
- **@dnd-kit** - For the excellent drag-and-drop library
- **TypeScript Team** - For the type safety features

## 📞 Support

If you have any questions or need help with the application, please:

1. Check the documentation above
2. Look at the code comments for implementation details
3. Create an issue in the repository

---

**Built with ❤️ using React, TypeScript, and modern web technologies.**