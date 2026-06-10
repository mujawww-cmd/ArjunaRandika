# 🔍 Debug Login Issue

## Quick Check - Open Browser Console (F12)

### 1. Check if Admin Account Exists

Paste ini di Console:
```javascript
const admin = localStorage.getItem('adminAccount')
console.log('Admin Account:', JSON.parse(admin))
```

**Expected Result:**
```json
{
  "email": "admin@portfolio.com",
  "password": "@Arjuna88",
  "role": "admin",
  "createdAt": "2024-..."
}
```

### 2. Check Current Session

Paste ini di Console:
```javascript
const session = localStorage.getItem('adminSession')
console.log('Current Session:', JSON.parse(session))
```

**Expected Result (if logged in):**
```json
{
  "email": "admin@portfolio.com",
  "role": "admin",
  "loggedIn": true,
  "loginTime": "2024-..."
}
```

### 3. Manual Login Test

Paste ini di Console untuk force login:
```javascript
localStorage.setItem('adminSession', JSON.stringify({
  email: 'admin@portfolio.com',
  role: 'admin',
  loggedIn: true,
  loginTime: new Date().toISOString()
}))
console.log('✅ Session created! Refresh page.')
```

Then refresh page and go to `/dashboard`

---

## Common Issues & Fixes

### Issue 1: "Invalid email or password"

**Check:**
1. Email exactly matches: `admin@portfolio.com`
2. Password exactly matches: `@Arjuna88`
3. No extra spaces

**Fix:**
```javascript
// Reset admin account
localStorage.setItem('adminAccount', JSON.stringify({
  email: 'admin@portfolio.com',
  password: '@Arjuna88',
  role: 'admin',
  createdAt: new Date().toISOString()
}))
```

### Issue 2: Dashboard redirects to login

**Check:**
```javascript
// Check protected route session
console.log('Has session?', !!localStorage.getItem('adminSession'))
```

**Fix:**
```javascript
// Create session manually
localStorage.setItem('adminSession', JSON.stringify({
  email: 'admin@portfolio.com',
  role: 'admin',
  loggedIn: true,
  loginTime: new Date().toISOString()
}))
// Then refresh page
```

### Issue 3: Login button does nothing

**Check:**
1. Open Console (F12)
2. Look for errors
3. Click login
4. See error messages

---

## Step-by-Step Debug

### 1. Clear Everything
```javascript
localStorage.clear()
console.log('✅ Storage cleared')
```

### 2. Create New Admin
Go to: `http://localhost:5173/create-admin`
- Email: `test@admin.com`
- Generate strong password
- Copy credentials

### 3. Verify Account Created
```javascript
const admin = localStorage.getItem('adminAccount')
console.log('Admin exists?', !!admin)
console.log('Admin data:', JSON.parse(admin))
```

### 4. Try Login
Go to: `http://localhost:5173/login`
- Use exact email & password
- Click Sign In
- Watch console for errors

### 5. If Login Success
```javascript
console.log('Session:', localStorage.getItem('adminSession'))
// Should show session data
```

### 6. Navigate to Dashboard
```javascript
window.location.href = '/dashboard'
```

---

## Expected Flow

1. **Create Admin** → localStorage stores account
2. **Login** → validates credentials → creates session
3. **Dashboard** → checks session → allows access
4. **Logout** → removes session → redirects to login

---

## Manual Access Dashboard

If all else fails:

```javascript
// Force create session
localStorage.setItem('adminSession', JSON.stringify({
  email: 'admin@portfolio.com',
  role: 'admin',
  loggedIn: true,
  loginTime: new Date().toISOString()
}))

// Navigate to dashboard
window.location.href = '/dashboard'
```

---

## Check Files Modified

Modified files that affect login:
1. `src/Pages/Login.jsx` - Login logic with localStorage
2. `src/components/ProtectedRoute.jsx` - Auth check
3. `src/Pages/Dashboard.jsx` - Logout logic
4. `src/Pages/CreateAdminSimple.jsx` - Account creation

---

## Test Credentials

Default test account:
```
Email: admin@portfolio.com
Password: @Arjuna88
```

---

## If Still Not Working

1. **Screenshot the error** in console
2. **Check Network tab** (F12 → Network)
3. **Try different browser** (clear browser)
4. **Check if files are saved** (git status or check timestamps)
5. **Restart dev server** (npm run dev)

---

**Pro Tip:** Keep browser console open (F12) during login to see real-time errors!
