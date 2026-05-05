# CRM Lead Management System

A full-stack Customer Relationship Management (CRM) application built to help sales teams manage leads, track their progress through a sales pipeline, add notes, and view dashboard analytics.

## Project Overview

This is a complete CRM application demonstrating:
- ✅ **Full-Stack Development** - React frontend + Node.js backend
- ✅ **Authentication** - JWT-based login system
- ✅ **CRUD Operations** - Complete lead management
- ✅ **Database Integration** - MySQL database with proper schema
- ✅ **Search & Filtering** - Advanced filtering by status, source, and salesperson
- ✅ **Dashboard** - Analytics and KPI display
- ✅ **Notes System** - Internal communication and follow-up tracking

## Tech Stack

### Frontend
- **React 19** with TypeScript
- **Vite** - Fast build tool
- **Material-UI (MUI)** - Professional UI components
- **Axios** - HTTP client
- **React Router** - Navigation
- **Context API** - State management

### Backend
- **Node.js** with Express.js
- **MySQL** - Database
- **JWT** - Authentication
- **CORS** - Cross-origin requests

## Project Structure

```
Customer-Relationship-Management-system/
├── backend/
│   ├── config/
│   │   └── db.js              # Database configuration
│   ├── controllers/
│   │   ├── authController.js  # Login & authentication
│   │   ├── dashboardController.js
│   │   ├── leadController.js  # Lead CRUD operations
│   │   └── noteController.js  # Note management
│   ├── middleware/
│   │   └── auth.js            # JWT middleware
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── leadRoutes.js
│   │   └── noteRoutes.js
│   ├── .env                   # Environment variables
│   ├── init-db.sql            # Database initialization
│   ├── package.json
│   └── server.js              # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   │   ├── Layout.tsx
│   │   │   │   └── Navbar.tsx
│   │   │   └── Leads/
│   │   │       └── LeadForm.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx  # Auth state management
│   │   ├── pages/
│   │   │   ├── Dashboard.tsx
│   │   │   ├── LeadDetailPage.tsx
│   │   │   ├── Leads.tsx
│   │   │   └── Login.tsx
│   │   ├── services/
│   │   │   ├── api.ts          # Axios instance
│   │   │   ├── auth.service.ts # Auth API calls
│   │   │   └── lead.service.ts # Lead API calls
│   │   ├── types/
│   │   │   └── index.ts        # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

### 1. Database Setup

```bash
# Connect to MySQL
mysql -u root -p

# Run the initialization script
source backend/init-db.sql;

# Exit MySQL
exit;
```

Or use a GUI tool (MySQL Workbench, phpMyAdmin) to import `backend/init-db.sql`.

**Database will be created with:**
- `users` table (with test user: admin@example.com / password123)
- `leads` table (with sample leads)
- `notes` table (with sample notes)

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Verify .env configuration
cat .env
# Expected output:
# PORT=5000
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD= (or your password)
# DB_NAME=crm_db
# JWT_SECRET=mysecretkey

# Start the backend server
npm start
# Server will run on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend/"Customer Relationship Management system"

# Install dependencies
npm install

# Start the development server
npm run dev
# Frontend will run on http://localhost:5173 (or next available port)
```

## Features

### 1. Authentication
- Simple email/password login
- JWT token-based authentication
- Protected routes
- Auto-logout on token expiration

**Test Credentials:**
- Email: `admin@example.com`
- Password: `password123`

### 2. Lead Management
- **Create** new leads with all required information
- **View** all leads in a table format
- **Edit** lead details
- **Delete** leads (cascade deletes related notes)
- **Update** lead status through quick buttons
- **Search** leads by name, company, or email
- **Filter** by:
  - Status (New, Contacted, Qualified, Proposal Sent, Won, Lost)
  - Lead Source (Website, LinkedIn, Referral, Cold Email, Event)
  - Assigned Salesperson

### 3. Lead Details Page
- Comprehensive lead information display
- Quick status change buttons
- Inline editing
- Related notes section
- Created/Updated date tracking

### 4. Notes Management
- Add notes to any lead
- View notes in chronological order
- Track who added each note
- Automatic timestamps

### 5. Dashboard
- **Total Leads** - Overall lead count
- **New Leads** - Newly added leads
- **Qualified Leads** - Leads ready for proposal
- **Won Leads** - Successfully closed deals
- **Lost Leads** - Deals that didn't close
- **Total Deal Value** - Sum of all estimated values
- **Won Deals Value** - Sum of won deals only

### 6. Error Handling
- Clear error messages for login failures
- Session expiration handling
- Network error detection
- Form validation
- Backend error responses

## API Endpoints

### Authentication
```
POST   /api/login              # Login with email/password
```

### Leads
```
GET    /api/leads              # Get all leads
GET    /api/leads/:id          # Get lead by ID
POST   /api/leads              # Create new lead
PUT    /api/leads/:id          # Update lead
DELETE /api/leads/:id          # Delete lead (cascade deletes notes)
```

### Notes
```
GET    /api/notes/:id          # Get notes for a lead
POST   /api/notes              # Add note to lead
```

### Dashboard
```
GET    /api/dashboard          # Get dashboard statistics
```

## Required Lead Fields

When creating or editing a lead, the following fields are required:

| Field | Type | Example | Options |
|-------|------|---------|---------|
| Lead Name | String | John Doe | - |
| Company Name | String | Tech Corp | - |
| Email | String | john@techcorp.com | - |
| Phone | String | +1-555-0101 | - |
| Lead Source | Enum | Website | Website, LinkedIn, Referral, Cold Email, Event |
| Assigned Salesperson | String | John Smith | Any name |
| Status | Enum | New | New, Contacted, Qualified, Proposal Sent, Won, Lost |
| Estimated Deal Value | Number | 50000 | Any amount |

## Key Concepts

### Lead
A potential customer you're trying to convert into a paying customer.

### Lead Source
Where the lead came from:
- **Website**: Visitor from your website
- **LinkedIn**: LinkedIn connection or ad
- **Referral**: Referred by existing customer
- **Cold Email**: Outbound email campaign
- **Event**: Tradeshow or conference

### Sales Pipeline
The stages a lead progresses through:
1. **New** - Lead just added to system
2. **Contacted** - Initial contact made
3. **Qualified** - Lead matches ideal customer profile
4. **Proposal Sent** - Proposal/quote sent to lead
5. **Won** - Successfully converted to customer
6. **Lost** - Lead not interested or lost to competitor

### Deal Value
The estimated revenue potential of the deal.

## Troubleshooting

### Database Connection Error
```
Error: Cannot connect to backend server
```
**Solutions:**
1. Ensure MySQL is running: `mysql -u root -p`
2. Check `.env` file has correct credentials
3. Verify database exists: `show databases;`
4. Restart backend server: `npm start`

### Login Issues
```
Error: Session expired. Please login again.
```
**Solutions:**
1. Clear browser storage: DevTools → Application → Clear All
2. Verify test user exists in database
3. Check JWT_SECRET in `.env`

### Token Not Saving
```
Auth check - Token exists: false
```
**Solutions:**
1. Check browser localStorage is enabled
2. Verify login response includes token
3. Check browser console for errors
4. Verify backend returns token in response

### Port Already in Use
```
Error: Port 5000 already in use
```
**Solutions:**
1. Kill existing process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux)
2. Or change PORT in `.env`

## Performance Optimization

The application includes:
- ✅ Database indexes on frequently searched columns
- ✅ JWT tokens for stateless authentication
- ✅ Cascade delete to maintain referential integrity
- ✅ Pagination-ready API design
- ✅ Lazy loading components

## Future Enhancements

Potential features to add:
- [ ] Pagination for leads list
- [ ] Export to CSV/Excel
- [ ] Advanced reporting and analytics
- [ ] Sales pipeline visualization (Kanban board)
- [ ] Email notifications
- [ ] User roles and permissions
- [ ] Activity timeline
- [ ] Custom fields
- [ ] Bulk operations
- [ ] Mobile app

## Development Commands

### Backend
```bash
cd backend
npm install      # Install dependencies
npm start        # Run production
npm run dev      # Run development
```

### Frontend
```bash
cd frontend/"Customer Relationship Management system"
npm install      # Install dependencies
npm run dev      # Run development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## Testing

### Manual Testing Checklist

**Authentication:**
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Session persists on page refresh
- [ ] Logout clears session
- [ ] Unauthenticated users redirected to login

**Lead Management:**
- [ ] Create lead with all fields
- [ ] View all leads in table
- [ ] Search by name/company/email
- [ ] Filter by status
- [ ] Filter by lead source
- [ ] Filter by salesperson
- [ ] Edit lead details
- [ ] Update lead status
- [ ] Delete lead (with confirmation)
- [ ] View lead details page

**Notes:**
- [ ] Add note to lead
- [ ] Note shows correct creator
- [ ] Note shows correct timestamp
- [ ] Multiple notes display in order

**Dashboard:**
- [ ] All statistics load correctly
- [ ] Numbers match filtered leads
- [ ] Refresh updates data
- [ ] Error shows if backend unavailable

## File Descriptions

### Backend Files

| File | Purpose |
|------|---------|
| `server.js` | Express server setup and route registration |
| `config/db.js` | MySQL connection configuration |
| `middleware/auth.js` | JWT verification middleware |
| `controllers/authController.js` | Login logic and JWT generation |
| `controllers/leadController.js` | Lead CRUD operations |
| `controllers/noteController.js` | Note management |
| `controllers/dashboardController.js` | Dashboard statistics queries |
| `.env` | Environment variables (database credentials, JWT secret) |
| `init-db.sql` | Database initialization and sample data |

### Frontend Files

| File | Purpose |
|------|---------|
| `App.tsx` | Main router and auth provider setup |
| `context/AuthContext.tsx` | Global authentication state |
| `services/api.ts` | Axios instance with auth interceptor |
| `services/auth.service.ts` | Authentication API calls |
| `services/lead.service.ts` | Lead and notes API calls |
| `pages/Login.tsx` | Login page |
| `pages/Dashboard.tsx` | Dashboard with KPIs |
| `pages/Leads.tsx` | Lead list with search/filter |
| `pages/LeadDetailPage.tsx` | Individual lead details and notes |
| `components/Layout/Layout.tsx` | Main layout wrapper |
| `components/Leads/LeadForm.tsx` | Create/edit lead form |

## Security Notes

### Current Implementation
- JWT tokens expire after 1 day
- Passwords stored in plain text (for demo - use bcrypt in production)
- CORS enabled for all origins (configure in production)
- Basic input validation

### Production Recommendations
1. Use bcryptjs to hash passwords
2. Add rate limiting for login attempts
3. Implement HTTPS
4. Add CSRF protection
5. Validate all inputs on backend
6. Use environment variables for secrets
7. Add API request logging
8. Implement request throttling
9. Add database backups
10. Use process manager (PM2)

## License

This project is for educational purposes.

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review browser console for errors
3. Check backend logs on `http://localhost:5000`
4. Verify database connection with: `mysql -u root crm_db -e "SELECT 1;"`
