# 🔧 COMPLETE MANUAL SETUP GUIDE
## Discord Bots 24/7 Hosting on Render

---

## 📋 **STEP 1: CREATE GITHUB REPOSITORY**

### 1.1 Create Repository on GitHub
1. Go to [github.com](https://github.com)
2. Click **"New"** or **"+"** → **"New repository"**
3. Repository name: `discord-bots-24-7`
4. Description: `24/7 Discord Self Bots for Ultimate Server Management`
5. Set to **Public** (required for free Render hosting)
6. ✅ **DO NOT** initialize with README, .gitignore, or license
7. Click **"Create repository"**

### 1.2 Connect Local Repository to GitHub
```bash
# Remove current remote (if exists)
git remote remove origin

# Add your actual GitHub repository
git remote add origin https://github.com/YOUR_ACTUAL_USERNAME/discord-bots-24-7.git

# Push to GitHub
git push -u origin main
```

---

## 🚀 **STEP 2: RENDER ACCOUNT SETUP**

### 2.1 Create Render Account
1. Go to [render.com](https://render.com)
2. Click **"Get Started for Free"**
3. Sign up using **GitHub account** (recommended)
4. Verify your email address

### 2.2 Connect GitHub to Render
1. In Render Dashboard, click **"New +"**
2. Select **"Web Service"**
3. Click **"Connect GitHub"**
4. Authorize Render to access your repositories
5. Find and select `discord-bots-24-7` repository

---

## ⚙️ **STEP 3: CONFIGURE RENDER SERVICE**

### 3.1 Basic Configuration
- **Name**: `discord-bots-24-7`
- **Branch**: `main`
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`

### 3.2 Advanced Settings
- **Service Type**: Change from "Web Service" to **"Background Worker"**
- **Plan**: Select **"Starter" ($7/month)** for 24/7 hosting
- **Auto-Deploy**: ✅ Enable

### 3.3 Environment Variables
Click **"Advanced"** → **"Add Environment Variable"**

Add these **EXACTLY** (one by one):

```
BOT1_TOKEN
Value: [Your Bot 1 Token from .env file]

BOT2_TOKEN  
Value: [Your Bot 2 Token from .env file]

BOT3_TOKEN
Value: [Your Bot 3 Token from .env file]

BOT4_TOKEN
Value: [Your Bot 4 Token from .env file]

BOT5_TOKEN
Value: [Your Bot 5 Token from .env file]

BOT6_TOKEN
Value: [Your Bot 6 Token from .env file]

NODE_ENV
Value: production
```

---

## 🎯 **STEP 4: DEPLOY AND MONITOR**

### 4.1 Deploy Service
1. Click **"Create Web Service"**
2. Wait for build to complete (3-5 minutes)
3. Check logs for any errors
4. Service should show **"Live"** status

### 4.2 Monitor Your Bots
- **Logs Tab**: View real-time bot activity
- **Metrics**: Check CPU/Memory usage
- **Events**: See deployment history

### 4.3 Verify Bots Are Running
Look for these messages in logs:
```
✅ Bot 1 started successfully
✅ Bot 2 started successfully  
✅ Bot 3 started successfully
✅ Bot 4 started successfully
✅ Bot 5 started successfully
✅ Bot 6 started successfully
🎯 All bots started! System running 24/7...
```

---

## 💰 **PRICING BREAKDOWN**

| Plan | Cost | Uptime | Best For |
|------|------|--------|----------|
| **Free** | $0 | Sleeps after 15min | Testing only |
| **Starter** | $7/month | **24/7** | Production bots |
| **Standard** | $25/month | 24/7 + More resources | High traffic |

---

## 🔧 **TROUBLESHOOTING**

### Build Fails
- Check `package.json` syntax
- Verify all dependencies are listed
- Look at build logs for specific errors

### Bots Not Starting
- Verify bot tokens are correct
- Check environment variables are set
- Look for Discord API errors in logs

### Service Sleeping (Free Plan)
- Upgrade to **Starter plan** for true 24/7
- Free plan sleeps after 15 minutes of inactivity

### Bot Crashes
- Automatic restart is built-in
- Check logs for crash reasons
- Verify Discord permissions

---

## 📞 **SUPPORT RESOURCES**

- **Render Docs**: [render.com/docs](https://render.com/docs)
- **Discord.js Guide**: [discordjs.guide](https://discordjs.guide/)
- **GitHub Issues**: Create issues in your repo for tracking

---

## ✅ **SUCCESS CHECKLIST**

- [ ] GitHub repository created and pushed
- [ ] Render account created with GitHub
- [ ] Service configured as Background Worker
- [ ] All 6 bot tokens added to environment
- [ ] Starter plan selected for 24/7 hosting
- [ ] Service deployed and showing "Live"
- [ ] All 6 bots running in logs
- [ ] No error messages in console

---

**🎉 CONGRATULATIONS! Your Discord bots are now running 24/7!**

Monitor them regularly and enjoy your automated Discord server management!
