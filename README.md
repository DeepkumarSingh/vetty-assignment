# Vetty Jira Board - Angular Assignment

A mini Jira-board like application built with Angular 15, featuring task management with drag-and-drop functionality.

## Features

- **Login Page**: Secure authentication with dummy credentials
- **Jira Board**: Four-column Kanban board (To Do, In Progress, Need Review, Completed)
- **Add Task**: Modal form to create new tasks with Title, ID, and Description
- **Drag & Drop**: Move tasks between columns using Angular CDK
- **LocalStorage**: Persistent data storage on the client side

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher) or yarn

## Step-by-Step Instructions to Run the Application

### Step 1: Install Node.js and npm
Make sure you have Node.js (v16 or higher) and npm installed on your system. You can verify by running:
```bash
node --version
npm --version
```

### Step 2: Navigate to Project Directory
Open your terminal/command prompt and navigate to the project directory:
```bash
cd Vetty
```

### Step 3: Install Dependencies
Install all required npm packages:
```bash
npm install
```
This will install all the dependencies listed in `package.json`, including Angular 15 and Angular CDK.

### Step 4: Start the Development Server
Run the Angular development server:
```bash
npm start
```
or
```bash
ng serve
```

The application will compile and start. You should see output indicating that the server is running, typically at `http://localhost:4200/`

### Step 5: Open in Browser
Open your web browser and navigate to:
```
http://localhost:4200
```

### Step 6: Login
Use the following credentials to log in:
- **Email**: `admin@test.com`
- **Password**: `admin123`

After successful login, you will be redirected to the Jira board.

## Usage

### Viewing Tasks
The board displays tasks in four columns:
- **To Do**: Tasks that need to be started
- **In Progress**: Tasks currently being worked on
- **Need Review**: Tasks awaiting review
- **Completed**: Finished tasks

### Adding a Task
1. Click the "+" button at the bottom of any column
2. Fill in the Task Title, Task ID, and Description
3. Click "Add Task" to create the task in that column

### Moving Tasks
1. Click and hold on any task card
2. Drag it to a different column
3. Release to drop the task in the new column

Tasks are automatically saved to LocalStorage and will persist across page refreshes.

## Login Credentials

- **Email**: `admin@test.com`
- **Password**: `admin123`

## Project Structure

```
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   └── task.model.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   └── task.service.ts
│   │   └── guards/
│   │       └── auth.guard.ts
│   ├── features/
│   │   ├── login/
│   │   │   └── login.component.ts
│   │   └── board/
│   │       ├── board.component.ts
│   │       ├── task-card/
│   │       │   └── task-card.component.ts
│   │       └── add-task-modal/
│   │           └── add-task-modal.component.ts
│   ├── shared/
│   │   └── constants/
│   │       └── task-status.enum.ts
│   ├── app.component.ts
│   ├── app.module.ts
│   └── app-routing.module.ts
└── styles.css
```

## Technologies Used

- Angular 15
- Angular CDK (Drag & Drop)
- TypeScript (ES2022)
- RxJS
- LocalStorage API

## Development Notes

- Object-oriented design patterns implemented
- Modular architecture with feature-based structure
- Clean code practices followed
- ES6+ features used throughout
- Form validation included

## Build

To build the project for production:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

