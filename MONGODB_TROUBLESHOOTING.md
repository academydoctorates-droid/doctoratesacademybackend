# MongoDB Atlas Connection Troubleshooting Guide

## Current Status
- ❌ Connection failing with timeout error
- 🌐 Your Public IP: **182.156.19.158**
- 🔗 Cluster: cluster0.iospf5y.mongodb.net

## Most Likely Issue: IP Not Whitelisted

### Solution: Whitelist Your IP in MongoDB Atlas

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com
2. **Login** with your credentials
3. **Select your project** (the one with cluster0)
4. **Click "Network Access"** in the left sidebar (under Security)
5. **Click "Add IP Address"** button
6. **Choose one of these options:**

   **Option A: Add Your Current IP (Recommended for production)**
   - Click "Add Current IP Address"
   - Or manually enter: `182.156.19.158`
   - Click "Confirm"

   **Option B: Allow Access from Anywhere (For development/testing only)**
   - Enter: `0.0.0.0/0`
   - Description: "Allow all IPs (development)"
   - ⚠️ **Warning**: This is less secure, only use for testing

7. **Wait 1-2 minutes** for changes to take effect

---

## Other Possible Issues

### Issue 2: Cluster is Paused (Free Tier)

Free tier clusters auto-pause after inactivity.

**Solution:**
1. Go to MongoDB Atlas Dashboard
2. Click on "Database" in left sidebar
3. Check if cluster shows "Paused"
4. Click "Resume" if paused
5. Wait 2-3 minutes for cluster to start

### Issue 3: Invalid Credentials

**Check:**
- Username: `GlobalAcademy`
- Password: `UryjX9t4trYtSWHD`

**Solution:**
1. Go to "Database Access" in MongoDB Atlas
2. Verify the user exists
3. Reset password if needed
4. Update `.env` file with new credentials

### Issue 4: Firewall/Antivirus Blocking

**Solution:**
1. Temporarily disable firewall/antivirus
2. Test connection
3. If it works, add exception for:
   - Port: 27017
   - Hosts: *.mongodb.net

### Issue 5: Corporate/School Network Restrictions

Some networks block MongoDB Atlas ports.

**Solution:**
- Try from a different network (mobile hotspot)
- Contact network administrator
- Use VPN

---

## Testing After Fixes

After making changes in MongoDB Atlas, test the connection:

```bash
node test-mongo-connection.js
```

If successful, start your app:

```bash
npm start
```

Then check: http://localhost:3000/api

---

## Alternative: Use Local MongoDB

If Atlas continues to fail, install MongoDB locally:

1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. Update `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/medicus
   ```

---

## Need More Help?

If issues persist:
1. Check MongoDB Atlas status: https://status.mongodb.com/
2. Review Atlas logs in the dashboard
3. Contact MongoDB support
