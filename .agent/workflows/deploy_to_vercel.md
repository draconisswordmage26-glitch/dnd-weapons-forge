---
description: How to deploy the DnD Weapons Forge app to Vercel via GitHub
---

# Deploying to Vercel

This guide assumes you have a [GitHub](https://github.com) account and a [Vercel](https://vercel.com) account.

## Step 1: Push your code to GitHub

1.  Initialize a git repository in your project folder (if you haven't already):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a new repository on GitHub (e.g., `dnd-weapons-forge`).
3.  Link your local repository to GitHub and push:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/dnd-weapons-forge.git
    git branch -M main
    git push -u origin main
    ```

## Step 2: Deploy on Vercel

1.  Log in to [Vercel](https://vercel.com).
2.  Click **"Add New..."** -> **"Project"**.
3.  Select **"Continue with GitHub"** if prompted.
4.  Find your `dnd-weapons-forge` repository in the list and click **"Import"**.
5.  **Configure Project**:
    -   **Framework Preset**: Vercel should automatically detect `Vite`.
    -   **Root Directory**: `./` (default).
    -   **Build Command**: `npm run build` (default).
    -   **Output Directory**: `dist` (default).
6.  Click **"Deploy"**.

## Step 3: Verify

Wait a moment for the build to complete. Vercel will provide a URL (e.g., `dnd-weapons-forge.vercel.app`). Click it to verify your live application.
