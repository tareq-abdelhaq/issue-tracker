# Issue Tracker

A minimal and elegant issue tracking application built with Next.js 16. Manage your projects with ease using a modern, responsive interface with dark mode support.

## Features

- 🔐 **Authentication System** - Secure user registration and login with JWT-based sessions
- 📝 **Issue Management** - Create, read, update, and delete issues
- 🏷️ **Status Tracking** - Track issues through different stages (Backlog, Todo, In Progress, Done)
- ⚡ **Priority Levels** - Organize issues by priority (Low, Medium, High)
- 🎨 **Modern UI** - Clean interface built with Tailwind CSS v4
- 🌙 **Dark Mode** - Full dark mode support
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⏱️ **Real-time Updates** - Automatic timestamp formatting with relative time display

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org) with App Router
- **Language**: TypeScript
- **Database**: PostgreSQL with [Drizzle ORM](https://orm.drizzle.team)
- **Authentication**: JWT with bcrypt password hashing
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom components with Lucide React icons
- **Validation**: Zod schema validation
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 20+ installed
- PostgreSQL database
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd issue-tracker
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Set up environment variables:

Create a `.env` file in the root directory with:

```env
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret_key_min_32_chars
```

4. Push the database schema:

```bash
npm run db:push
```

5. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
issue-tracker/
├── app/
│   ├── (auth)/          # Authentication pages (signin, signup)
│   ├── (marketing)/     # Public marketing pages
│   ├── actions/         # Server actions for auth and issues
│   ├── api/            # API routes
│   ├── components/     # Reusable React components
│   ├── dashboard/      # Dashboard page
│   ├── data-models/    # Data model definitions
│   ├── issues/         # Issue management pages
│   └── styles/         # Global styles
├── db/                 # Database configuration and schema
├── lib/                # Utility functions and helpers
└── public/             # Static assets
```

## Key Features Explained

### Authentication

- Secure password hashing with bcrypt
- JWT-based session management
- Protected routes with middleware
- Automatic token refresh

### Issue Management

- Create issues with title, description, status, and priority
- Edit existing issues
- Delete issues with confirmation
- Filter and sort issues by status and priority
- Relative timestamp display (e.g., "2 hours ago")

### Database Schema

- **Users**: Email-based authentication with hashed passwords
- **Issues**: Linked to users with status, priority, and timestamps
- Relational data with Drizzle ORM

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push database schema changes

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

This project is built for educational purposes as part of the Next.js Fundamentals course.
