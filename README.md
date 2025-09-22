# Assignment: Webpage + Real-time Clock + Backend with MySQL

This repo contains three parts:
1. Frontend: A webpage showcasing multiple styling techniques and a real-time clock (frontend/).
2. Backend: Simple Express.js REST API connected to MySQL (backend/).
3. Instructions to run and push to GitHub.

---

## Frontend
Open `frontend/index.html` in a browser (no server needed). It contains examples of:
- Inline styles
- Internal styles (via &lt;style&gt;)
- External stylesheet (`styles.css`)
- CSS variables, Flexbox, Grid, Animations
- A real-time clock implemented in `script.js` (updates every second).

## Backend (Node.js + MySQL)
Prerequisites: Node.js, npm, MySQL server.

Steps:
1. Copy `backend/.env.example` to `backend/.env` and set your DB credentials.
2. Run the SQL script `backend/db.sql` to create the database and table:
   - Using mysql CLI: `mysql -u root -p < backend/db.sql`
3. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Start server:
   ```bash
   npm start
   ```
5. API endpoints:
   - `GET /api/users` — list users
   - `GET /api/users/:id` — get user
   - `POST /api/users` — create user `{name,email}`
   - `PUT /api/users/:id` — update user
   - `DELETE /api/users/:id` — delete user

## How to publish to GitHub (commands)
From project root:
```bash
git init
git add .
git commit -m "Assignment: frontend + backend"
# create repo on GitHub (via web or gh cli)
# using gh CLI:
gh repo create assignment-web --public --source=. --remote=origin --push
# OR manually create repo on GitHub then:
git remote add origin git@github.com:<your-username>/assignment-web.git
git branch -M main
git push -u origin main
```

If you want, I can prepare the GitHub repo for you — but I need your GitHub credentials or to be authorized, which I don't have. So instead I've prepared the full project here; you can push it easily using the instructions above.

---
