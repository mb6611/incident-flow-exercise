# IncidentFlow - Training Exercise

A deliberately flawed incident management dashboard designed to test candidates' ability to identify and refactor bad code patterns during technical interviews.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npm run db:push
npm run db:seed
```

3. Create a `.env` file with:
```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="training-secret-key-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Test Credentials

- **Username:** `username`
- **Password:** `vallum-password`

## Pages

- `/dashboard` - List of incidents
- `/incidents/[id]` - Incident detail page
- `/incidents/new` - Create new incident
- `/login` - Login page

## API Routes

- `GET/POST /api/incidents` - List and create incidents
- `GET/PUT /api/incidents/[id]` - Get and update incident
- `POST /api/incidents/[id]/comments` - Add comment to incident

## Exercise Instructions

This codebase contains intentional problems and anti-patterns. Your task is to:

1. **Review the codebase** (10 minutes)
   - Explore the code structure
   - Identify problematic patterns

2. **Fix critical issues** (40 minutes)
   - Select 2-3 of the most important problems
   - Implement fixes
   - Explain your approach and reasoning

Focus on:
- **Security vulnerabilities**
- **Performance issues**
- **Architectural problems**
- **Code quality issues**

## What to Look For

The codebase intentionally contains issues in these areas:

- API route organization and error handling
- Server component data fetching patterns
- Client component state management
- Database query optimization
- Authentication and authorization
- Code architecture and separation of concerns
- Input validation and error handling
- React patterns and performance

Good luck!
