# CRM API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All endpoints (except `/login`) require authentication via JWT token in the Authorization header.

### Authorization Header Format
```
Authorization: Bearer <token>
```

**Example:**
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  http://localhost:5000/api/leads
```

---

## Endpoints

### 1. Authentication

#### POST `/login`
Login with email and password to receive JWT token.

**No Authentication Required**

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "name": "Admin User"
  }
}
```

**Error Response (400):**
```json
{
  "msg": "User not found"
}
```

**Error Response (400):**
```json
{
  "msg": "Wrong password"
}
```

**Error Response (400):**
```json
{
  "msg": "Email and password are required"
}
```

---

### 2. Leads

#### GET `/leads`
Get all leads.

**Authentication:** Required

**Query Parameters:** None

**Success Response (200):**
```json
[
  {
    "id": 1,
    "lead_name": "John Doe",
    "company_name": "Tech Corp",
    "email": "john@techcorp.com",
    "phone": "+1-555-0101",
    "lead_source": "Website",
    "assigned_salesperson": "John Smith",
    "status": "New",
    "estimated_deal_value": 50000,
    "created_date": "2025-01-15T10:30:00.000Z",
    "last_updated_date": "2025-01-15T10:30:00.000Z"
  }
]
```

**Error Response (401):**
```json
{
  "msg": "Invalid or expired token"
}
```

**Error Response (500):**
```json
{
  "msg": "Error fetching leads"
}
```

---

#### GET `/leads/:id`
Get a specific lead by ID.

**Authentication:** Required

**URL Parameters:**
- `id` (number) - Lead ID

**Success Response (200):**
```json
{
  "id": 1,
  "lead_name": "John Doe",
  "company_name": "Tech Corp",
  "email": "john@techcorp.com",
  "phone": "+1-555-0101",
  "lead_source": "Website",
  "assigned_salesperson": "John Smith",
  "status": "New",
  "estimated_deal_value": 50000,
  "created_date": "2025-01-15T10:30:00.000Z",
  "last_updated_date": "2025-01-15T10:30:00.000Z"
}
```

**Error Response (400):**
```json
{
  "msg": "Invalid lead ID"
}
```

**Error Response (404):**
```json
{
  "msg": "Lead not found"
}
```

---

#### POST `/leads`
Create a new lead.

**Authentication:** Required

**Request Body:**
```json
{
  "lead_name": "John Doe",
  "company_name": "Tech Corp",
  "email": "john@techcorp.com",
  "phone": "+1-555-0101",
  "lead_source": "Website",
  "assigned_salesperson": "John Smith",
  "status": "New",
  "estimated_deal_value": 50000
}
```

**Field Requirements:**
| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| lead_name | string | Yes | Cannot be empty |
| company_name | string | Yes | Cannot be empty |
| email | string | Yes | Valid email format |
| phone | string | Yes | Minimum 7 characters |
| lead_source | enum | Yes | One of: Website, LinkedIn, Referral, Cold Email, Event |
| assigned_salesperson | string | Yes | Cannot be empty |
| status | enum | Yes | One of: New, Contacted, Qualified, Proposal Sent, Won, Lost |
| estimated_deal_value | number | Yes | Must be >= 0 |

**Success Response (201):**
```json
{
  "msg": "Lead created successfully",
  "id": 1
}
```

**Error Response (400):**
```json
{
  "msg": "Valid email is required, Valid phone number is required"
}
```

**Error Response (400):**
```json
{
  "msg": "A lead with this email already exists"
}
```

---

#### PUT `/leads/:id`
Update an existing lead.

**Authentication:** Required

**URL Parameters:**
- `id` (number) - Lead ID

**Request Body:** (Same as POST /leads)
```json
{
  "lead_name": "John Doe",
  "company_name": "Tech Corp",
  "email": "john@techcorp.com",
  "phone": "+1-555-0101",
  "lead_source": "Website",
  "assigned_salesperson": "John Smith",
  "status": "Qualified",
  "estimated_deal_value": 75000
}
```

**Success Response (200):**
```json
{
  "msg": "Lead updated successfully"
}
```

**Error Response (400):**
```json
{
  "msg": "Invalid lead ID"
}
```

**Error Response (404):**
```json
{
  "msg": "Lead not found"
}
```

---

#### DELETE `/leads/:id`
Delete a lead (cascades delete all notes).

**Authentication:** Required

**URL Parameters:**
- `id` (number) - Lead ID

**Success Response (200):**
```json
{
  "msg": "Lead deleted successfully"
}
```

**Error Response (400):**
```json
{
  "msg": "Invalid lead ID"
}
```

**Error Response (404):**
```json
{
  "msg": "Lead not found"
}
```

---

### 3. Notes

#### GET `/notes/:id`
Get all notes for a specific lead.

**Authentication:** Required

**URL Parameters:**
- `id` (number) - Lead ID

**Success Response (200):**
```json
[
  {
    "id": 1,
    "lead_id": 1,
    "note_content": "Initial contact made. Interested in demo.",
    "created_by": "John Smith",
    "created_date": "2025-01-15T10:30:00.000Z"
  },
  {
    "id": 2,
    "lead_id": 1,
    "note_content": "Demo scheduled for next week.",
    "created_by": "John Smith",
    "created_date": "2025-01-16T14:15:00.000Z"
  }
]
```

**Error Response (400):**
```json
{
  "msg": "Invalid lead ID"
}
```

**Error Response (500):**
```json
{
  "msg": "Error fetching notes"
}
```

---

#### POST `/notes`
Add a new note to a lead.

**Authentication:** Required

**Request Body:**
```json
{
  "lead_id": 1,
  "note_content": "Initial contact made. Interested in demo.",
  "created_by": "john@example.com"
}
```

**Field Requirements:**
| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| lead_id | number | Yes | Must be valid lead ID |
| note_content | string | Yes | 3-5000 characters |
| created_by | string | No | Will use "Anonymous" if not provided |

**Success Response (201):**
```json
{
  "msg": "Note added successfully",
  "id": 1
}
```

**Error Response (400):**
```json
{
  "msg": "Valid lead ID is required"
}
```

**Error Response (400):**
```json
{
  "msg": "Note must be at least 3 characters long"
}
```

**Error Response (404):**
```json
{
  "msg": "Lead not found"
}
```

---

### 4. Dashboard

#### GET `/dashboard`
Get dashboard statistics.

**Authentication:** Required

**Query Parameters:** None

**Success Response (200):**
```json
{
  "total_leads": 8,
  "new_leads": 2,
  "qualified_leads": 2,
  "won_leads": 1,
  "lost_leads": 1,
  "total_estimated_value": 720000,
  "total_won_value": 200000
}
```

**Error Response (500):**
```json
{
  "msg": "Error fetching dashboard data"
}
```

---

## Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Request succeeded | GET /leads |
| 201 | Created - Resource created | POST /leads |
| 400 | Bad Request - Invalid data | Invalid email format |
| 401 | Unauthorized - Missing/invalid token | No Authorization header |
| 404 | Not Found - Resource doesn't exist | Lead ID not found |
| 500 | Server Error | Database connection error |

---

## Example Requests

### 1. Login
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

### 2. Get All Leads
```bash
curl -X GET http://localhost:5000/api/leads \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 3. Create Lead
```bash
curl -X POST http://localhost:5000/api/leads \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "lead_name": "Jane Smith",
    "company_name": "Innovation Inc",
    "email": "jane@innovationinc.com",
    "phone": "+1-555-0102",
    "lead_source": "LinkedIn",
    "assigned_salesperson": "Sarah Johnson",
    "status": "New",
    "estimated_deal_value": 75000
  }'
```

### 4. Update Lead Status
```bash
curl -X PUT http://localhost:5000/api/leads/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "lead_name": "John Doe",
    "company_name": "Tech Corp",
    "email": "john@techcorp.com",
    "phone": "+1-555-0101",
    "lead_source": "Website",
    "assigned_salesperson": "John Smith",
    "status": "Qualified",
    "estimated_deal_value": 50000
  }'
```

### 5. Add Note
```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "lead_id": 1,
    "note_content": "Demo completed successfully. Customer interested in pricing.",
    "created_by": "john@example.com"
  }'
```

### 6. Get Dashboard Stats
```bash
curl -X GET http://localhost:5000/api/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Data Validation

### Lead Status Options
```
New               - Lead just added
Contacted         - Initial contact made
Qualified         - Lead matches ideal customer profile
Proposal Sent     - Proposal/quote sent
Won               - Deal won
Lost              - Deal lost
```

### Lead Source Options
```
Website           - From website
LinkedIn          - LinkedIn connection or ad
Referral          - Referred by existing customer
Cold Email        - Outbound email campaign
Event             - Tradeshow or conference
```

### Email Validation
Must be a valid email format: `example@domain.com`

### Phone Validation
Must be at least 7 characters

### Deal Value Validation
Must be a positive number or zero

---

## Rate Limiting

Currently, there is no rate limiting. In production, consider implementing:
- Login attempts: Max 5 per 15 minutes per IP
- API requests: Max 100 per minute per user
- Create/Update: Max 50 per minute per user

---

## Error Handling

All errors follow this format:
```json
{
  "msg": "Error description"
}
```

### Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| "Invalid or expired token" | JWT token is invalid or expired | Login again to get new token |
| "User not found" | Email doesn't exist in database | Check credentials |
| "Lead not found" | Lead ID doesn't exist | Verify lead ID |
| "A lead with this email already exists" | Email already in use | Use different email |
| "Valid email is required" | Email format invalid | Use valid email format |
| "Valid lead source is required" | Lead source not in enum | Use: Website, LinkedIn, Referral, Cold Email, Event |

---

## Pagination (Future Enhancement)

The API is designed to support pagination. Future versions may include:
```
GET /leads?page=1&limit=20
GET /leads?offset=0&limit=50
```

---

## Filtering (Frontend Only)

Currently, all filtering happens on the frontend. Future versions may move filtering to backend:
```
GET /leads?status=Won&lead_source=Website
GET /leads?assigned_salesperson=John Smith
GET /leads?search=Tech
```

---

## Sorting (Future Enhancement)

Future versions may support sorting:
```
GET /leads?sort=created_date&order=desc
GET /leads?sort=estimated_deal_value&order=asc
```

---

## Response Times

Expected response times:
- Login: < 100ms
- Get All Leads: < 500ms (with 100 leads)
- Get Single Lead: < 100ms
- Create/Update: < 200ms
- Delete Lead: < 300ms (cascade delete notes)
- Get Notes: < 200ms (with 50 notes)
- Dashboard Stats: < 500ms

---

## Security Considerations

1. **Always use HTTPS in production**
2. **Store JWT secret in environment variables**
3. **Implement CORS restrictions**
4. **Add rate limiting**
5. **Validate all inputs on backend** (Already implemented)
6. **Use prepared statements** (Already implemented)
7. **Never expose sensitive data in responses**
8. **Implement request logging**
9. **Use CSRF tokens for state-changing operations**

---

## Support & Debugging

### Check Backend Logs
```bash
# Backend is running and showing logs in terminal
# Look for API call logs: 📤 POST /api/leads
```

### Test with Postman
1. Import endpoints from this documentation
2. Set Authorization header with Bearer token
3. Test each endpoint
4. Check response body for errors

### Common Issues

**401 Unauthorized:**
- Token missing or invalid
- Token expired (need to login again)
- Authorization header format wrong

**400 Bad Request:**
- Invalid input data
- Required fields missing
- Data validation failed

**404 Not Found:**
- Resource doesn't exist
- Wrong endpoint URL
- Typo in resource ID

**500 Internal Server Error:**
- Database connection issue
- Backend server down
- Unhandled exception

---

## Version History

### v1.0.0 (Current)
- Initial release
- Basic CRUD operations
- Notes management
- Dashboard statistics
- JWT authentication
- Input validation

### Future Versions
- Pagination support
- Backend filtering
- User roles and permissions
- Bulk operations
- Email notifications
- Export to CSV
