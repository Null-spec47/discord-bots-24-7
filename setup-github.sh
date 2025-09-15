#!/bin/bash

echo "🔧 GitHub Repository Setup Script"
echo "================================="
echo ""

# Get GitHub username
read -p "Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username is required!"
    exit 1
fi

echo ""
echo "📝 Steps to complete:"
echo "1. Go to https://github.com/new"
echo "2. Repository name: discord-bots-24-7"
echo "3. Make it PUBLIC (required for free Render)"
echo "4. DO NOT initialize with README"
echo "5. Click 'Create repository'"
echo ""

read -p "Have you created the repository on GitHub? (y/n): " REPO_CREATED

if [ "$REPO_CREATED" != "y" ]; then
    echo "❌ Please create the repository first, then run this script again."
    exit 1
fi

echo ""
echo "🔗 Connecting to GitHub..."

# Remove existing remote if exists
git remote remove origin 2>/dev/null

# Add new remote
git remote add origin https://github.com/$GITHUB_USERNAME/discord-bots-24-7.git

echo "✅ Remote added: https://github.com/$GITHUB_USERNAME/discord-bots-24-7.git"

# Push to GitHub
echo "📤 Pushing to GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "🎉 SUCCESS! Repository pushed to GitHub"
    echo "🔗 Repository URL: https://github.com/$GITHUB_USERNAME/discord-bots-24-7"
    echo ""
    echo "Next steps:"
    echo "1. Go to render.com"
    echo "2. Create new Background Worker service"  
    echo "3. Connect to your GitHub repository"
    echo "4. Follow the MANUAL-SETUP-GUIDE.md"
else
    echo ""
    echo "❌ Failed to push to GitHub"
    echo "Please check:"
    echo "- Repository exists and is public"
    echo "- You have write access"
    echo "- GitHub username is correct"
fi
