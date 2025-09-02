# Todo Application

A full-stack CRUD Todo application built with React frontend and Node.js backend.

## Features

- ✅ **Create** new todos with title, description, and due dates
- 📖 **Read** and display all todos with intelligent time-based organization
- ✏️ **Update** existing todos (edit title, description, due date, completion status)
- 🗑️ **Delete** todos with confirmation
- ⏰ **Time Management**:
  - Set due dates and times for todos
  - Automatic categorization by urgency (Overdue, Due Soon, Upcoming)
  - Visual indicators for different time statuses
  - Smart sorting by due date
- 🎨 Beautiful, modern UI with responsive design
- 📱 Mobile-friendly interface
- ⚡ Real-time updates
- 🔄 Automatic data persistence

## Tech Stack

### Frontend
- **React** - UI library
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **UUID** - Unique ID generation
- **CORS** - Cross-origin resource sharing
- **JSON File Storage** - Simple data persistence

## Project Structure

```
todo-app/
├── package.json                 # Root package.json with scripts
├── backend/
│   ├── package.json            # Backend dependencies
│   ├── server.js               # Express server with API routes
│   └── todos.json              # Data storage (auto-generated)
└── frontend/
    ├── package.json            # React app dependencies
    ├── public/                 # Static files
    └── src/
        ├── App.js              # Main React component
        ├── App.css             # Styling
        └── components/
            ├── TodoForm.js     # Add new todo form
            ├── TodoList.js     # Todo list container
            ├── TodoItem.js     # Individual todo item
            └── EditTodoModal.js # Edit todo modal
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Quick Start

1. **Clone and navigate to the project:**
   ```bash
   cd todo-app
   ```

2. **Install all dependencies:**
   ```bash
   npm run install-all
   ```

3. **Start both frontend and backend:**
   ```bash
   npm run dev
   ```

This will start:
- Backend server on `http://localhost:5000`
- React frontend on `http://localhost:3000`

### Manual Setup

If you prefer to run frontend and backend separately:

1. **Start the backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **In a new terminal, start the frontend:**
   ```bash
   cd frontend
   npm install
   npm start
   ```

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo by ID |
| DELETE | `/api/todos/:id` | Delete a todo by ID |

### API Request/Response Examples

**Create Todo:**
```bash
POST /api/todos
Content-Type: application/json

{
  "title": "Learn React",
  "description": "Complete the React tutorial"
}
```

**Response:**
```json
{
  "id": "uuid-string",
  "title": "Learn React",
  "description": "Complete the React tutorial",
  "completed": false,
  "createdAt": "2024-01-01T12:00:00.000Z",
  "updatedAt": "2024-01-01T12:00:00.000Z"
}
```

## Usage

1. **Adding Todos:** Fill in the title (required), description (optional), and due date/time (optional) in the form and click "Add Todo"

2. **Viewing Todos:** Todos are automatically organized by urgency:
   - 🚨 **Overdue** - Past due date
   - ⏰ **Due Soon** - Due within 24 hours
   - 📅 **Upcoming** - Due in more than 24 hours
   - 📝 **No Due Date** - Todos without time constraints
   - ✅ **Completed** - Finished todos

3. **Time Features:**
   - Visual badges show relative time (e.g., "Due in 2 hours", "Overdue by 1 day")
   - Color-coded sections and borders for easy identification
   - Automatic sorting by due date within each category

4. **Completing Todos:** Click the checkbox next to any todo to mark it as complete/incomplete

5. **Editing Todos:** Click the "Edit" button to open a modal where you can modify the title, description, due date, and completion status

6. **Deleting Todos:** Click the "Delete" button and confirm to permanently remove a todo

## Development

### Available Scripts

In the project root:
- `npm run dev` - Start both frontend and backend
- `npm run server` - Start only the backend
- `npm run client` - Start only the frontend
- `npm run install-all` - Install dependencies for all parts

### Backend Development
- The server uses `nodemon` for auto-restart on file changes
- Data is stored in `backend/todos.json` (created automatically)
- CORS is enabled for frontend communication

### Frontend Development
- React development server with hot reload
- Modern CSS with flexbox and grid layouts
- Responsive design for mobile and desktop

## Troubleshooting

**Backend not starting:**
- Ensure port 5000 is available
- Check that all backend dependencies are installed

**Frontend can't connect to backend:**
- Verify the backend is running on port 5000
- Check the `API_BASE_URL` in `App.js` matches your backend URL

**Data not persisting:**
- The `todos.json` file should be created automatically in the backend directory
- Ensure the backend has write permissions to its directory

## Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration (MongoDB, PostgreSQL)
- [ ] Todo categories and tags
- [ ] Due dates and reminders
- [ ] Search and filtering capabilities
- [ ] Drag and drop reordering
- [ ] Dark mode theme
- [ ] Export/import functionality

## License

MIT License - feel free to use this project for learning and development purposes.
