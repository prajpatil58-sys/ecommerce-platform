# Push to GitHub

Your code is committed locally. To push to GitHub:

## 1. Create a GitHub repository (if not already created)

1. Go to https://github.com/new
2. Repository name: `ecommerce-platform` (or any name)
3. Choose **Public**
4. Do **not** initialize with README (we already have code)
5. Click **Create repository**

## 2. Update remote URL (if your username is different)

```bash
cd c:\Users\Admin\Documents\ecommerce-platform
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and repo name.

## 3. Push to GitHub

```bash
cd c:\Users\Admin\Documents\ecommerce-platform
git push -u origin main
```

You'll be prompted for your GitHub username and password. Use a **Personal Access Token** (not password) if you have 2FA enabled.

### Create a Personal Access Token (if needed)

1. GitHub → Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Select scope: `repo`
4. Copy the token and use it as the password when pushing
