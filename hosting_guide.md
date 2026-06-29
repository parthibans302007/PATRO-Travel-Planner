# Hosting Guide - PATRO Travel Planner

Since your project is a **Fullstack Node.js Application** (an Express backend server that serves a compiled React frontend), hosting it requires a platform that supports running active backend servers.

Here are the best free and simple methods to host your website.

---

## Recommended: Host for Free on [Render.com](https://render.com)

Render is one of the easiest and most popular platforms to host fullstack Node.js applications for free.

### Step 1: Push your code to GitHub
Make sure all your files are committed and pushed to a repository on GitHub (such as `origin/main`).

### Step 2: Create a Web Service on Render
1. Go to [Render.com](https://render.com) and sign up for a free account.
2. In your Render Dashboard, click the blue **New +** button in the top right and select **Web Service**.
3. Connect your GitHub account and select your `PATRO-Travel-Planner` repository.

### Step 3: Configure your Web Service settings
Fill in the following details in the creation form:
- **Name**: `patro-travel-planner` (or any name you prefer)
- **Region**: Select the region closest to you (e.g., Singapore or Oregon)
- **Branch**: `main`
- **Runtime**: `Node`
- **Build Command**: 
  ```bash
  npm install && npm run build
  ```
- **Start Command**: 
  ```bash
  npm start
  ```
- **Instance Type**: Select the **Free** tier.

### Step 4: Deploy!
Click **Create Web Service** at the bottom of the page. Render will automatically:
1. Pull your code from GitHub.
2. Run `npm install` to download dependencies.
3. Run `npm run build` to compile your React frontend.
4. Run `npm start` to start your Express server.

Once the log says `Server running on port X` and shows a green **Live** badge, Render will provide you with a free public URL (e.g. `https://patro-travel-planner.onrender.com`) to access your website from anywhere in the world!

---

## Alternative: Host on [Railway.app](https://railway.app)

Railway is another excellent developer platform with a trial tier.

1. Sign up on [Railway.app](https://railway.app).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select your repository.
4. Railway will automatically detect the `package.json` scripts and deploy your fullstack application. It will automatically run `npm run build` and start the server using `npm start`.
5. Under your service settings, click **Generate Domain** to get a public URL.
