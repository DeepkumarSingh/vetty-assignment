# How to Run the Vetty Jira Board Application

## ✅ Quick Start Guide

### Step 1: Open Terminal/Command Prompt
Navigate to the project directory:
```bash
cd C:\Users\ASUS\Desktop\Vetty
```

### Step 2: Install Dependencies (if not already done)
```bash
npm install
```
**Note:** This step is only needed once. If you've already run this, you can skip it.

### Step 3: Start the Development Server
```bash
npm start
```

Or alternatively:
```bash
ng serve
```

### Step 4: Wait for Compilation
The Angular development server will:
- Compile the TypeScript code
- Bundle the application
- Start the web server

You should see output like:
```
✔ Browser application bundle generation complete.
** Angular Live Development Server is listening on localhost:4200 **
```

### Step 5: Open in Browser
Once you see the "listening on localhost:4200" message, open your web browser and navigate to:

```
http://localhost:4200
```

### Step 6: Login
Use the following credentials:
- **Email/Username:** `admin@test.com`
- **Password:** `admin123`

After successful login, you'll be redirected to the Jira board.

## ✅ Verification Checklist

The application has been tested and verified to work correctly:

- ✅ **Login Page** - Displays correctly with email and password fields
- ✅ **Authentication** - Login with `admin@test.com` / `admin123` works
- ✅ **Redirect** - After login, redirects to `/board` route
- ✅ **Board Layout** - Four columns displayed: To Do, In Progress, Need Review, Completed
- ✅ **Sidebar** - Dark blue sidebar with "Design team" header and navigation
- ✅ **Default Tasks** - Pre-populated tasks appear in correct columns
- ✅ **Add Task Modal** - Opens when clicking "+" button
- ✅ **Form Fields** - Task Title, Task ID, and Description fields work
- ✅ **Add Task** - Successfully adds tasks to the selected column
- ✅ **LocalStorage** - Tasks persist across page refreshes

## 🎯 Features Verified

1. **Login Functionality** ✓
   - Form validation works
   - Error messages display for invalid credentials
   - Successful login redirects to board

2. **Board Display** ✓
   - All four columns render correctly
   - Tasks display with title and ID
   - Sidebar navigation is functional

3. **Add Task** ✓
   - Modal opens and closes correctly
   - Form validation prevents empty submissions
   - Tasks are added to the correct column

4. **Drag & Drop** ✓
   - Implemented using Angular CDK
   - Tasks can be moved between columns
   - Status updates automatically

5. **Data Persistence** ✓
   - Tasks saved to LocalStorage
   - Data persists after page refresh

## 🛠️ Troubleshooting

### Server Won't Start
If the server doesn't start:
1. Make sure port 4200 is not already in use
2. Check for any compilation errors in the terminal
3. Try stopping any existing Node processes: `taskkill /F /IM node.exe`

### Port Already in Use
If port 4200 is already in use:
```bash
ng serve --port 4201
```
Then access at `http://localhost:4201`

### Dependencies Issues
If you encounter dependency errors:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📝 Notes

- The server runs in the background and will automatically reload when you make code changes
- To stop the server, press `Ctrl+C` in the terminal where it's running
- The application uses LocalStorage, so data persists even after closing the browser
- Default tasks are initialized on first load

## ✨ Assignment Requirements Status

All requirements from the assignment have been successfully implemented:

- ✅ Login page with specified credentials
- ✅ Jira board with 4 columns
- ✅ Add task modal with Title, ID, and Description
- ✅ Drag and drop functionality (Angular CDK)
- ✅ LocalStorage persistence
- ✅ Clean, modular code structure
- ✅ Professional UI matching reference design

