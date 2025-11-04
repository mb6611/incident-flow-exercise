# IncidentFlow

An incident management dashboard built with Next.js. This is a code review exercise.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** SQLite with Prisma ORM
- **Authentication:** NextAuth.js v5
- **Styling:** Tailwind CSS (with dark mode)
- **Language:** TypeScript

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   Create a `.env` file:
   ```
   DATABASE_URL="file:./prisma/dev.db"
   NEXTAUTH_SECRET="training-secret-key-change-in-production"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Initialize database:**
   ```bash
   npm run db:push
   npm run db:seed
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Open:** [http://localhost:3000](http://localhost:3000)

## Login

- **Username:** `username`
- **Password:** `vallum-password`

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/          # Dashboard page (list of incidents)
│   ├── incidents/          # Incident detail and create pages
│   └── api/                # API routes
├── components/             # React components
├── lib/
│   ├── services/          # Business logic layer
│   ├── auth.ts            # Authentication helpers
│   └── prisma.ts          # Prisma client instance
├── types/                 # TypeScript type definitions
└── auth.ts                # NextAuth configuration
```

## Application Overview

**IncidentFlow** is an incident management system where users can:
- View a list of incidents for their organization
- Create new incidents
- View incident details and comments
- Add comments to incidents

### Key Pages

- `/dashboard` - Lists all incidents for the logged-in user's organization
- `/incidents/[id]` - Shows incident details, comments, and metadata
- `/incidents/new` - Form to create a new incident
- `/login` - Authentication page

### API Routes

- `GET /api/incidents` - Fetch all incidents for user's organization
- `POST /api/incidents` - Create a new incident
- `GET /api/incidents/[id]` - Fetch a single incident
- `PUT /api/incidents/[id]` - Update an incident
- `POST /api/incidents/[id]/comments` - Add a comment to an incident
- `GET /api/users/[id]` - Fetch user information

## Database Schema

The app uses SQLite with Prisma. Main models:
- **User** - Users belong to organizations
- **Organization** - Organizations contain users and incidents
- **Incident** - Incidents belong to organizations, have reporters and optional assignees
- **Comment** - Comments belong to incidents and users