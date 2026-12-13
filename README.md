# SpendWise — Personal Expense & Budget Tracker

A full-stack MERN application for managing personal income, expenses and monthly budgets.

## Features

- User registration and login with JWT authentication and bcrypt password hashing
- Protected APIs and per-user data isolation
- Add, edit, delete and filter income/expense transactions
- Dashboard with balance, income, expenses and recent transactions
- Monthly overall budget and category budgets
- Budget usage progress and overspending warnings
- Analytics with category breakdown and monthly income/expense charts
- Input validation, centralized API errors and loading/empty states

## Technology

- MongoDB Atlas / MongoDB, Mongoose
- Node.js, Express.js
- React, Vite, React Router
- Axios, Recharts, Lucide React
- JWT, bcryptjs

## Project Structure

```text
SpendWise/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── output/
│   ├── Dashboard.png
│   ├── Transactions.png
│   ├── Budget Management.png
│   ├── Analytics.png
│   └── Login and Registration.png
├── spendwise_system_architecture-1.png
└── README.md
```

## Requirements

- Node.js 18+ (Node.js 22 is supported)
- npm
- A MongoDB database, such as MongoDB Atlas

## Setup

### 1. Backend

Open a terminal in the `backend` folder:

```bash
npm install
```

Copy `.env.example` to `.env` and fill in your MongoDB connection string and a long random JWT secret.

Example `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/spendwise?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

You should see `MongoDB connected successfully` and `SpendWise API running on port 5000`.

Health check:

[http://localhost:5000/api/health](http://localhost:5000/api/health)

### 2. Frontend

Open a second terminal in the `frontend` folder:

```bash
npm install
```

Copy `.env.example` to `.env` (the default API URL works locally):

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open the URL printed by Vite, normally:

[http://localhost:5173](http://localhost:5173)

## First Use

1. Register with your name, email and password.
2. Sign in.
3. Add an income transaction and a few expenses.
4. Open Budgets and create a monthly budget.
5. Review Dashboard and Analytics.

## API Overview

All routes are prefixed with `/api`.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| GET | `/health` | No | API health |
| POST | `/auth/register` | No | Create account |
| POST | `/auth/login` | No | Sign in |
| GET | `/auth/me` | Yes | Current user |
| GET | `/expenses` | Yes | List/filter transactions |
| POST | `/expenses` | Yes | Create transaction |
| PUT | `/expenses/:id` | Yes | Update own transaction |
| DELETE | `/expenses/:id` | Yes | Delete own transaction |
| GET | `/budgets` | Yes | List budgets with spent amount |
| POST | `/budgets` | Yes | Create/update month/category budget |
| PUT | `/budgets/:id` | Yes | Update own budget |
| DELETE | `/budgets/:id` | Yes | Delete own budget |
| GET | `/dashboard/summary` | Yes | Dashboard totals and charts |

Transaction filters: `type`, `category`, `from`, `to`, `search`.

## Testing Checklist

- Register a new account and log in.
- Try a duplicate email and an invalid password.
- Create income and expense transactions.
- Edit and delete a transaction.
- Confirm dashboard totals change after transaction changes.
- Create a budget and check its spent/progress values.
- Log out and verify protected pages require login.
- Register a second account and confirm it cannot see the first account's records.

## Code0 Development Activity Log

Complete this section with your real Code0 usage. Do not claim activities you did not perform. For each activity, keep a screenshot and record the prompt, what Code0 suggested, what you checked manually, and the result.

Suggested activities:

1. Asked Code0 to review the Express/Mongoose project structure; independently checked imports, route mounting and server startup.
2. Asked Code0 to help implement JWT registration/login; checked password hashing, token creation and invalid-login responses.
3. Asked Code0 to review transaction CRUD APIs; tested create/list/update/delete and ownership checks using the app or an API client.
4. Asked Code0 to help build reusable React transaction form/table components; checked form validation and that API errors display correctly.
5. Asked Code0 to debug a real issue encountered during integration; recorded the error, fix and successful retest.

## Application Screenshots

### Dashboard

![SpendWise Dashboard](output/Dashboard.png)

### Transactions

![SpendWise Transactions](output/Transactions.png)

### Budget Management

![SpendWise Budget Management](<output/Budget Management.png>)

### Analytics

![SpendWise Analytics](output/Analytics.png)

### Login and Registration

![SpendWise Login and Registration](<output/Login and Registration.png>)

## System Architecture

SpendWise follows a three-tier architecture:

![SpendWise System Architecture](spendwise_system_architecture-1.png)

1. **Frontend:** React.js provides the user interface.
2. **Backend:** Node.js and Express.js handle API requests, authentication and business logic.
3. **Database:** MongoDB stores user accounts, transactions and budget information.

The frontend communicates with the backend using REST APIs and Axios. The backend interacts with MongoDB through Mongoose.

## Testing Results

- Backend API testing: 18/18 tests passed (as reported by Code0).
- Frontend testing: Manually verified.
- Authentication: Registration and login.
- Transaction management: Create, update and delete.
- Data persistence: Verified after browser refresh and login.

## Security Notes

- Never commit `.env` files or real database credentials.
- Passwords are hashed before storage.
- JWT-protected routes identify the current user; database queries are scoped to that user.
- This is an educational starter application, not a certified financial product.

## Known Limitations

- Currency is displayed in Indian Rupees (INR).
- Budgets are monthly and use the month selected by the user.
- No bank account connection or automatic transaction import is included.
- Deployment configuration is not included; local setup is documented above.

## Future Enhancements

- Export monthly financial reports as PDF or Excel.
- Add recurring income and expense reminders.
- Introduce savings goals and financial insights.
- Add interactive financial reports.
- Deploy the application for public access.

## Author

**Jenitlin Nisha S**

Computer Science and Engineering Student

**FRANCIS XAVIER ENGINEERING COLLEGE**

GitHub: [https://github.com/JenitlinNisha](https://github.com/JenitlinNisha)
