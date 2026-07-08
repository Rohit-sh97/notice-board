# Notice Board Management System

## Tech Stack

- Next.js
- React.js
- Prisma ORM
- PostgreSQL (Neon)
- Tailwind CSS

## Features

- Create Notice
- View Notices
- Update Notice
- Delete Notice
- Responsive UI
- REST API
- Database Integration

## Installation

```bash
git clone <repository-url>

cd notice-board

npm install
```

## Environment Variables

Create a `.env` file:

```env
DATABASE_URL=your_database_url
```

## Run the Project

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

## API Endpoints

### GET

```
GET /api/notices
```

### POST

```
POST /api/notices
```

### PUT

```
PUT /api/notices/:id
```

### DELETE

```
DELETE /api/notices/:id
```

## Folder Structure

```
components/
pages/
lib/
prisma/
styles/
```

## Author

Rohit Sharma