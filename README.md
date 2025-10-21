## Equation Explorer Pro

React (JSX) + Node/Express + MongoDB app for learning algebra with visuals, persistence, and analytics.

### Requirements
- Node 18+
- MongoDB (local or Atlas)

### Setup

#### Option 1: MongoDB Atlas (Recommended)
1. Create a free MongoDB Atlas account at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create a new cluster (free tier available)
3. Create a database user with read/write permissions
4. Get your connection string from Atlas dashboard
5. Create `backend/.env` with your Atlas connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/equation_explorer_pro?retryWrites=true&w=majority
   PORT=4000
   ```

#### Option 2: Local MongoDB
1. Install MongoDB locally
2. Create `backend/.env` with:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/equation_explorer_pro
   PORT=4000
   ```

#### Installation & Running
1. Install dependencies
   - Backend: `cd backend && npm install`
   - Frontend: `cd ../frontend && npm install`
2. Seed database
   - `cd backend && npm run seed`
3. Start servers
   - Backend: `npm run dev` (port 4000)
   - Frontend: `cd ../frontend && npm start` (port 3000)
   - Or from root: `npm run dev` (runs both)
4. Open `http://localhost:3000`

### Frontend
- React Router pages: Home, Solver, Dashboard, About
- Components: `EquationDisplay`, `EquationBuilder`, `Visualizer`, `AttemptForm`, `StatsChart`
- Recharts for graphs, responsive CSS Grid/Flexbox, accessible labels and nav

### Backend
- Express + Mongoose
- Models: Equation, Attempt, User
- Endpoints:
  - GET `/api/equations?level=easy|medium|hard`
  - POST `/api/solve` { equationId, userAnswer, userSteps? }
  - POST `/api/attempts`
  - GET `/api/stats?userId=...`

### Tests
- Backend solver unit tests: `cd backend && npm test`
- CI-friendly: `npm run test:ci`

### Sample JSON
Request POST `/api/solve`:
```json
{ "equationId": "64f...", "userAnswer": 3 }
```
Response:
```json
{ "correct": true, "solutionSteps": ["Given: 2x + 4 = 10", "2x = 6", "x = 3"], "scoreDelta": 10 }
```

### Troubleshooting
- **Atlas Connection Issues**: Ensure your IP is whitelisted in Atlas Network Access
- **Environment Variables**: Make sure `.env` file is in `backend/` directory
- **Frontend API**: Set `REACT_APP_API_URL=http://localhost:4000/api` in `frontend/.env` if needed
- **Port Conflicts**: Change `PORT` in backend `.env` and update frontend env accordingly


