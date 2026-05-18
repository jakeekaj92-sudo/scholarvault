# ScholarVault

ScholarVault is a production-ready research repository website for students, researchers, and academic teams. It supports authenticated uploads, structured research metadata, file previews, search and filters, dashboards, admin analytics, comments, ratings, bookmarks, citation export, and local or S3-compatible storage.

## Tech Stack

- Frontend: Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Recharts, Lucide icons
- Backend: Next.js API route handlers running on Node.js
- Database: PostgreSQL with Prisma ORM
- Auth: JWT in HTTP-only cookies, bcrypt password hashing, role-based access
- Storage: Local development storage or S3-compatible object storage
- UX: Responsive layout, light/dark mode, toast notifications, loading skeletons, empty states, animated image-led landing page

Hero photography is sourced from [Unsplash by Hasnain Ayaz](https://unsplash.com/photos/person-working-on-a-laptop-coding-and-analyzing-data-Su1XYFlftXA), free to use under the Unsplash License.

## Folder Structure

```txt
.
├── prisma/
│   ├── schema.prisma
│   ├── search-index.sql
│   └── seed.ts
├── public/
│   └── demo/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── research/
│   │   │   ├── upload/
│   │   │   ├── admin/
│   │   │   ├── search/
│   │   │   └── storage/
│   │   ├── about/
│   │   ├── admin/
│   │   ├── contact/
│   │   ├── dashboard/
│   │   ├── library/
│   │   ├── profile/
│   │   ├── research/[id]/
│   │   └── upload/
│   ├── components/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── landing/
│   │   ├── research/
│   │   ├── upload/
│   │   └── ui/
│   ├── lib/
│   └── types/
└── uploads/
```

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL` and `JWT_SECRET` in `.env`.

4. Generate Prisma and push the schema:

```bash
npm run db:generate
npm run db:push
```

5. Seed realistic demo content:

```bash
npm run db:seed
```

6. Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Demo accounts after seeding:

```txt
Admin: admin@scholarvault.test / Admin12345!
User:  researcher@scholarvault.test / Research12345!
```

## Environment Variables

See `.env.example` for the full list. Important values:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/scholarvault?schema=public"
JWT_SECRET="replace-with-a-64-character-random-secret"
STORAGE_PROVIDER="local"
LOCAL_UPLOAD_DIR="./uploads"
MAX_UPLOAD_MB="50"
```

For production storage, set:

```env
STORAGE_PROVIDER="s3"
S3_REGION="us-east-1"
S3_BUCKET="your-bucket"
S3_ACCESS_KEY_ID="..."
S3_SECRET_ACCESS_KEY="..."
S3_PUBLIC_BASE_URL="https://cdn.example.com"
```

## Database Schema

The Prisma schema includes:

- `User`: profile, role, email verification, uploads, bookmarks, follows
- `ResearchMaterial`: title, authors, abstract, tags, DOI, citation, stats, category, department, status
- `ResearchFile`: file type, MIME type, storage key, public URL, checksum, thumbnail URL
- `ResearchVersion`: version history for archived materials
- `Comment`, `Rating`, `Bookmark`, `Follow`
- `ShareLink`, `DownloadEvent`, `Notification`
- `PasswordResetToken`, `EmailVerificationToken`

Optional PostgreSQL full-text search index:

```bash
psql "$DATABASE_URL" -f prisma/search-index.sql
```

## API Routes

Authentication:

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`
- `GET|POST /api/auth/verify-email`

Research:

- `GET /api/research`
- `POST /api/research`
- `GET /api/research/[id]`
- `PUT /api/research/[id]`
- `DELETE /api/research/[id]`
- `POST /api/upload`
- `GET|POST /api/research/[id]/comments`
- `POST /api/research/[id]/rating`
- `POST|DELETE /api/research/[id]/bookmark`
- `POST /api/research/[id]/download`
- `POST /api/research/[id]/share`
- `GET /api/research/[id]/citation?format=apa|mla|bibtex`
- `POST|DELETE /api/users/[id]/follow`

Discovery and admin:

- `GET /api/search/suggestions`
- `GET /api/admin/stats`
- `GET /api/storage/[...path]`

## Security and Performance

- Passwords are hashed with bcrypt.
- JWTs are stored in HTTP-only, same-site cookies.
- Admin routes enforce role-based access.
- Auth, forgot-password, and upload endpoints use in-memory rate limiting.
- Uploads validate file types and max file size.
- User text is sanitized before persistence.
- PostgreSQL full-text search can be indexed with `prisma/search-index.sql`.
- Prisma queries include indexes for category, department, dates, downloads, and ownership.

For production, replace the placeholder email behavior with Resend, Postmark, SES, or your institution's SMTP provider.

## Password Reset Emails

Password reset tokens are stored in PostgreSQL. In development, the forgot-password page shows the reset link on screen if SMTP is not configured.

To send real emails, fill these values in `.env`:

```env
EMAIL_FROM="ScholarVault <your-email@gmail.com>"
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-gmail-app-password"
```

For Gmail, use an app password from your Google account security settings, not your normal Gmail password.

## Deployment

1. Provision PostgreSQL.
2. Configure S3-compatible storage.
3. Set environment variables in your hosting provider.
4. Run `npm run build`.
5. Run migrations with Prisma before starting the app.
6. Apply `prisma/search-index.sql` for full-text search performance.

The app is suitable for Vercel, Render, Fly.io, Railway, or a containerized Node host. Use S3-compatible storage in serverless deployments because local filesystem uploads are ephemeral.
