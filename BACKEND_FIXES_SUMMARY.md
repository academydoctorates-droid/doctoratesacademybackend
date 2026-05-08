# Backend MongoDB Connection Fixes - Summary

## ✅ What Was Fixed

### 1. **ConfigModule Setup** (app.module.ts)
**Problem:** Environment variables weren't loading properly.

**Solution:** Added proper ConfigModule configuration:
```typescript
ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: '.env',
})
```

**Explanation:** This tells NestJS to load the `.env` file and make environment variables available globally across all modules.

---

### 2. **MongoDB Connection Using ConfigService** (app.module.ts)
**Problem:** `process.env.MONGODB_URI` was being read at compile time (before .env file was loaded), resulting in `undefined`.

**Solution:** Changed from:
```typescript
// ❌ OLD - Doesn't work
MongooseModule.forRoot(process.env.MONGODB_URI)
```

To:
```typescript
// ✅ NEW - Works correctly
MongooseModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: async (configService: ConfigService) => {
    const uri = configService.get<string>('MONGODB_URI');
    console.log('🔗 Connecting to MongoDB...');
    console.log('📍 URI:', uri ? uri.replace(/:[^:@]+@/, ':****@') : 'NOT FOUND');
    return {
      uri: uri,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };
  },
  inject: [ConfigService],
})
```

**Explanation:** 
- `forRootAsync` waits for ConfigModule to load before reading environment variables
- `ConfigService` provides the correct way to access environment variables in NestJS
- Added console logs to verify the URI is being loaded
- Added timeout settings to fail faster if connection issues occur

---

### 3. **Port Configuration** (main.ts)
**Problem:** Port was hardcoded to 3000, ignoring the PORT environment variable.

**Solution:** Changed from:
```typescript
// ❌ OLD
await app.listen(3000);
```

To:
```typescript
// ✅ NEW
const port = process.env.PORT || 3000;
await app.listen(port);
console.log(`🚀 Application is running on: http://localhost:${port}`);
console.log(`📚 Swagger API docs: http://localhost:${port}/api`);
```

**Explanation:** Now the app will use PORT=8080 from .env file, with a fallback to 3000 if not set.

---

### 4. **Environment Variables** (.env)
**Current Configuration:**
```env
RAZORPAY_KEY_ID=rzp_test_UCojw0OfaGr3md
RAZORPAY_KEY_SECRET=toDuAe8XXhyjVvYoSvoUlP8M
PORT=8080
MONGODB_URI=mongodb+srv://GlobalAcademy:UryjX9t4trYtSWHD@cluster0.iospf5y.mongodb.net/medicus?retryWrites=true&w=majority
```

**Explanation:**
- Using `mongodb+srv://` format (SRV connection string)
- Database name: `medicus`
- Includes retry logic and write concern settings

---

## ⚠️ Current Issue: Network/Firewall Blocking MongoDB

### Symptoms:
- Connection times out after 5 seconds
- Error: `Server selection timed out` or `ECONNREFUSED`
- Network test shows port 27017 is reachable
- You mentioned mongodump/bsondump work successfully

### Possible Causes:

1. **DNS Resolution Issue with Node.js**
   - Node.js DNS resolver might be different from system DNS
   - SRV records might not resolve correctly in Node.js

2. **IP Not Whitelisted in MongoDB Atlas**
   - Your IP: `182.156.19.158`
   - Check MongoDB Atlas → Network Access
   - Add your IP or use `0.0.0.0/0` for testing

3. **Different Connection String Format**
   - mongodump might be using a different connection string
   - Need to see the exact command you used

---

## 🔍 Next Steps to Diagnose

### Please provide the following information:

1. **What exact mongodump command worked for you?**
   ```bash
   # Example:
   mongodump --uri="mongodb+srv://..." --out=./backup
   ```

2. **Check MongoDB Atlas Network Access:**
   - Go to: https://cloud.mongodb.com
   - Click: Network Access
   - Is `182.156.19.158` in the list?
   - Or is `0.0.0.0/0` (allow all) enabled?

3. **Check if cluster is active:**
   - Go to: Database in MongoDB Atlas
   - Is the cluster status "Active" or "Paused"?

---

## 🧪 Testing Commands

### Test MongoDB Connection:
```bash
node test-mongo-connection.js
```

### Test Direct Connection:
```bash
node test-direct-connection.js
```

### Start Backend:
```bash
npm start
```

### Check if Backend is Running:
```bash
# PowerShell
Invoke-WebRequest -Uri http://localhost:8080/api

# Or open in browser:
http://localhost:8080/api
```

---

## 📝 What Changed in Code

### Files Modified:
1. ✅ `src/app.module.ts` - Fixed MongoDB connection with ConfigService
2. ✅ `src/main.ts` - Added PORT environment variable support
3. ✅ `.env` - Updated MongoDB URI format

### Files Created:
1. `test-mongo-connection.js` - Test script for MongoDB connection
2. `test-direct-connection.js` - Direct MongoDB driver test
3. `MONGODB_TROUBLESHOOTING.md` - Detailed troubleshooting guide
4. `BACKEND_FIXES_SUMMARY.md` - This file

---

## ✅ Expected Behavior After Fix

When you run `npm start`, you should see:
```
[Nest] Starting Nest application...
🔗 Connecting to MongoDB...
📍 URI: mongodb+srv://GlobalAcademy:****@cluster0...
[Nest] AppModule dependencies initialized
[Nest] MongooseModule dependencies initialized
... (all other modules)
🚀 Application is running on: http://localhost:8080
📚 Swagger API docs: http://localhost:8080/api
```

Then you can access:
- http://localhost:8080/api - Swagger documentation
- http://localhost:8080/members - Members API
- http://localhost:8080/post - Posts API

---

## 🔧 Alternative Solutions if Connection Still Fails

### Option 1: Use Local MongoDB
```bash
# Install MongoDB Community Edition
# Then update .env:
MONGODB_URI=mongodb://localhost:27017/medicus
```

### Option 2: Use Different Network
- Try mobile hotspot
- Try from home network (if currently on corporate/school network)
- Use VPN

### Option 3: Contact MongoDB Support
- Check: https://status.mongodb.com/
- Review Atlas logs in dashboard
- Contact MongoDB support with connection logs

---

## 📞 Need More Help?

If the connection still fails, please provide:
1. The exact mongodump command that worked
2. Screenshot of MongoDB Atlas Network Access page
3. Output of: `node test-mongo-connection.js`
