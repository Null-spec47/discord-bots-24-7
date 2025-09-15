# 🚀 Render 24/7 Hosting Guide

## Quick Setup Steps:

### 1. **Render Account Setup**
- Sign up at [render.com](https://render.com)
- Connect your GitHub repository
- Choose the **Starter Plan ($7/month)** for 24/7 hosting

### 2. **Deploy Your Bots**
```bash
# Push your code to GitHub first
git add .
git commit -m "Deploy Discord bots to Render"
git push origin main
```

### 3. **Create New Service**
- Go to Render Dashboard
- Click "New +" → "Web Service"
- Connect your GitHub repo
- Select this repository

### 4. **Configuration**
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Plan**: Select "Starter" ($7/month)
- **Service Type**: Change to "Background Worker"

### 5. **Environment Variables**
Add these in Render Dashboard:
```
BOT1_TOKEN = [Your Bot 1 Token]
BOT2_TOKEN = [Your Bot 2 Token]
BOT3_TOKEN = [Your Bot 3 Token]
BOT4_TOKEN = [Your Bot 4 Token]
BOT5_TOKEN = [Your Bot 5 Token]
BOT6_TOKEN = [Your Bot 6 Token]
NODE_ENV = production
```

## 🔥 Features:
- ✅ **24/7 Uptime** (with Starter plan)
- ✅ **Auto-restart** on crashes
- ✅ **6 Bots running simultaneously**
- ✅ **Environment-based configuration**
- ✅ **Logs & monitoring**

## 💰 Pricing:
- **Free Plan**: Sleeps after 15 minutes (NOT 24/7)
- **Starter Plan**: $7/month for true 24/7 hosting

## 🔧 Alternative Free 24/7 Options:
1. **Railway** - $5/month
2. **Heroku** - $7/month  
3. **Digital Ocean** - $4/month
4. **AWS EC2** - ~$3.50/month

## 📝 Notes:
- Keep your `.env` file local (never commit tokens)
- Monitor logs in Render dashboard
- Bots auto-restart on failures
- Use `render.yaml` for easy redeployment

---
**Ready to deploy? Run the git commands above and follow the Render setup!**
