# Farewell Letters - Setup Guide

## 🎉 Quick Demo (No Setup Required!)

To see how the letters are displayed without any configuration:

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Visit the demo page:**
   ```
   http://localhost:3000/demo
   ```

You'll see 5 sample letters with the full postbox UI, animations, and letter viewer!

---

## 📋 Sample Letters Included

The database has been seeded with 5 heartfelt farewell letters from "Sarah Thompson" with:
- ✅ 3 unread letters (with pulse indicators)
- ✅ 2 read letters
- ✅ Different message lengths and styles
- ✅ Dates ranging from today to 7 days ago

---

## 🔧 Full Setup (For Production Use)

### 1. Clerk Authentication Setup

1. **Create a Clerk account:** https://clerk.com
2. **Create a new application**
3. **Get your API keys** from the Clerk dashboard
4. **Update `.env.local`:**
   ```env
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   ```
5. **Configure Clerk settings:**
   - Go to "Email, Phone, Username" settings
   - Enable only "Email address" as identifier
   - Disable username and phone
   - Enable "Email verification code" for passwordless sign-in

6. **Set up Clerk webhook:**
   - Go to "Webhooks" in Clerk dashboard
   - Add endpoint: `http://localhost:3000/api/webhooks/clerk` (use ngrok for local testing)
   - Subscribe to: `user.created` and `user.updated`
   - Copy the webhook secret to `.env.local`:
     ```env
     CLERK_WEBHOOK_SECRET=whsec_...
     ```

### 2. Resend Email Setup

1. **Create a Resend account:** https://resend.com
2. **Get your API key** from the dashboard
3. **Add to `.env.local`:**
   ```env
   RESEND_API_KEY=re_...
   ```
4. **Update the "from" email** in `lib/email.ts`:
   - For testing: Use `onboarding@resend.dev`
   - For production: Verify your domain first

### 3. Test the Full Flow

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Send a test letter:**
   - Go to http://localhost:3000
   - Click "Write Letter"
   - Download the template or upload your own Excel file
   - Format: Email, Name, Message columns
   - Confirm and send

3. **View as recipient:**
   - Sign in with the recipient email
   - View your postbox at `/postbox`
   - Click on a letter to read it
   - Letter auto-marks as read

---

## 🗂️ Database Commands

```bash
# Generate new migrations after schema changes
npx drizzle-kit generate

# Apply migrations
npx drizzle-kit migrate

# Seed with sample data
npm run db:seed

# Open Drizzle Studio (visual database editor)
npx drizzle-kit studio
```

---

## 📁 Key Files

### Components
- `components/home/` - Hero, WriteLetter, PostboxSection
- `components/upload/` - FileUpload, UploadModal, ConfirmationDialog
- `components/postbox/` - LetterCard, LetterList, LetterViewer

### API Routes
- `app/api/letters/send/route.ts` - Send bulk letters
- `app/api/letters/my-letters/route.ts` - Get user's letters
- `app/api/letters/mark-read/route.ts` - Mark as read
- `app/api/webhooks/clerk/route.ts` - Sync Clerk users

### Database
- `lib/db/schema.ts` - Database schema (users, letters, emailLogs)
- `lib/db/index.ts` - Database client
- `lib/db/seed.ts` - Sample data seeder

### Utilities
- `lib/email.ts` - Resend email integration
- `lib/upload-parser.ts` - Excel file parsing
- `lib/utils.ts` - Helper functions

---

## 🎨 Design System

**Colors:**
- Background: `#FAF9F6` (warm off-white)
- Text: `#3E3E3E` (soft black)
- Accent: `#8B7355` (muted brown)
- Cards: `#FFFFFF` (pure white)
- Borders: `#E5E1DA` (warm gray)

**Philosophy:**
- Calm, minimal, rooted aesthetic
- No gradients - solid colors only
- Generous whitespace
- Subtle animations with Framer Motion
- Paper-like textures

---

## 🚀 Deployment (Cloudflare Pages)

For production deployment with D1:

1. **Create Cloudflare account**
2. **Create D1 database:**
   ```bash
   wrangler d1 create farewell-db-production
   ```
3. **Update `wrangler.toml`** with the database ID
4. **Deploy to Cloudflare Pages:**
   ```bash
   wrangler pages deploy
   ```
5. **Apply migrations to production:**
   ```bash
   wrangler d1 migrations apply farewell-db-production --remote
   ```

---

## 🐛 Troubleshooting

**Letters not showing in postbox?**
- Check if user exists in database
- Verify recipientId matches the signed-in user
- Check browser console for errors

**Upload failing?**
- Verify Excel file has columns: Email, Name, Message
- Check file format (.xlsx, .xls, .csv)
- Look for validation errors in the upload modal

**Emails not sending?**
- Verify RESEND_API_KEY is set
- Check Resend dashboard for delivery status
- Look at console logs for email errors

---

## 📞 Support

For issues or questions, check the implementation plan at:
`/Users/justinbenito/.claude/plans/mighty-beaming-dolphin.md`
