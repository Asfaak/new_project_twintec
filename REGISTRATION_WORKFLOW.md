# TWINTEC Registration & Authentication Workflow

## Complete Registration Flow

### Step 1: User Registration (Frontend)
**Location:** `/register` page
**Component:** `RegisterForm`

1. User fills out the registration form with:
   - First Name
   - Last Name
   - Email
   - Password (min 6 characters)
   - Phone Number
   - Desired Course
   - Optional Message

2. User clicks "Create Account & Register" button

### Step 2: Form Submission (Client-side)
**Component:** `components/register/register-form.tsx`

The form sends a POST request to `/api/auth/signup` with:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+94771234567",
  "courseEnrolled": "electrical-installation"
}
```

### Step 3: Backend Processing (Server-side)
**Route:** `/api/auth/signup`
**File:** `app/api/auth/signup/route.ts`

The API performs these actions:

1. **Create Supabase Auth User**
   - Registers user with Supabase Authentication
   - Sends confirmation email to user
   - Email contains magic link for verification

2. **Create Student Profile**
   - Stores student details in `public.students` table
   - Links profile to auth user ID
   - Records: first_name, last_name, email, phone, course_enrolled

3. **Response**
   - Returns success message: "Sign up successful. Please check your email to confirm."
   - Or returns error if something fails

### Step 4: User Sees Success Page (Frontend)
**Component:** `components/register/register-form.tsx` (success state)

- Shows green checkmark success icon
- Displays message thanking user
- After 2 seconds, automatically redirects to `/register-success`

### Step 5: Registration Success Page
**Location:** `/register-success` page
**File:** `app/register-success/page.tsx`

Displays:
- ✅ Registration Successful message
- 📧 Instructions to check email for confirmation
- 3-step process:
  1. Verify Your Email (click confirmation link)
  2. Return & Login (use credentials)
  3. Start Learning (access courses)
- Links to Login page and Home page

### Step 6: Email Confirmation (User Action)
**User receives email from Supabase with:**
- Subject: Email confirmation request
- Confirmation link: Contains `code` parameter
- Format: `{APP_URL}/auth/callback?code=XXXXX`

User must click the confirmation link to verify their email.

### Step 7: Email Verification Callback (Server-side)
**Route:** `/auth/callback`
**File:** `app/auth/callback/route.ts`

When user clicks email link:

1. **Extract Confirmation Code**
   - Gets `code` parameter from URL

2. **Exchange Code for Session**
   - Calls: `supabase.auth.exchangeCodeForSession(code)`
   - Supabase verifies the code is valid and not expired

3. **Session Created**
   - User session is established
   - Email is marked as verified
   - User is now authenticated

4. **Redirect to Dashboard**
   - Redirects to `/dashboard?next=/dashboard`
   - User lands on their personal dashboard

### Step 8: Dashboard Access (Authenticated)
**Location:** `/dashboard` page
**File:** `app/dashboard/page.tsx`

User sees:
- **Profile Information**
  - First Name, Last Name
  - Email Address
  - Phone Number
- **Course Enrollment**
  - Their enrolled course
  - Course materials info
- **Account Status**
  - Email Verified ✓
  - Account Active ✓
- **Quick Links**
  - View All Courses
  - Contact Support
  - Logout button

---

## Error Scenarios

### 1. Email Confirmation Link Expired
**Route:** `/auth/error?message=Email+confirmation+failed`
**File:** `app/auth/error/page.tsx`

Shows error page with:
- Error message
- Troubleshooting steps
- Button to go back to registration
- Button to contact support

### 2. Invalid Email/Password During Registration
**Handled by:** `/api/auth/signup`

Returns error response:
```json
{
  "error": "User already exists" | "Invalid email" | "Password too weak"
}
```

User sees error message on register page with details.

### 3. Database Error During Profile Creation
**Handled by:** `/api/auth/signup`

Returns error:
```json
{
  "error": "Failed to create student profile"
}
```

Auth user is created but profile isn't (shouldn't happen with RLS).

---

## Database Tables

### `auth.users` (Supabase built-in)
```sql
id (UUID)
email
password_hash (encrypted)
email_confirmed_at
raw_user_meta_data
{
  first_name: string,
  last_name: string
}
```

### `public.students` (Custom table)
```sql
id (UUID) - references auth.users(id)
first_name (TEXT)
last_name (TEXT)
email (TEXT)
phone (TEXT)
course_enrolled (TEXT)
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

---

## Authentication Flow Summary

```
Register Form
    ↓
POST /api/auth/signup
    ↓
Create Auth User (Supabase)
    ↓
Send Confirmation Email
    ↓
Create Student Profile
    ↓
Show Success Page
    ↓
User Clicks Email Link
    ↓
GET /auth/callback?code=XXX
    ↓
Exchange Code for Session
    ↓
Redirect to /dashboard
    ↓
User Logged In & Authenticated
```

---

## Key Features

✅ **Email Verification Required** - Users must confirm email before full access
✅ **Secure Password Storage** - Supabase handles bcrypt hashing
✅ **Row Level Security** - Students can only access their own data
✅ **Session Management** - Automatic session handling after email confirmation
✅ **Error Handling** - User-friendly error messages at each step
✅ **Success Notifications** - Clear feedback at each stage
✅ **Dashboard Access** - Authenticated users can view their profile

---

## What's Stored in Database

After successful registration:

1. **In `auth.users`:**
   - Email
   - Password (hashed)
   - First/Last name in metadata
   - Email confirmed timestamp

2. **In `public.students`:**
   - User ID (links to auth.users)
   - First/Last name
   - Email
   - Phone number
   - Enrolled course
   - Registration timestamps

---

## Next Steps for User

After dashboard access:
1. View course materials (coming soon)
2. Update profile in Settings
3. Contact support with questions
4. Logout when finished

