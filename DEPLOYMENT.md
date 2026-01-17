# How to Publish Your Portfolio Website

Congratulations on finishing your portfolio! Here are the two best ways to publish it for free.

## Option 1: GitHub Pages (Recommended)
Since you are a developer, this is the best way. It gives you a `yourusername.github.io` URL.

### Step 1: Initialize Git
Open your terminal (PowerShell or Command Prompt) in your project folder (`C:\Users\ELCOT\Documents\portfolio`) and run:

```bash
git init
git add .
git commit -m "Initial commit - Portfolio V1"
```

### Step 2: Create a Repository on GitHub
1.  Log in to [GitHub.com](https://github.com/).
2.  Click the **+** icon in the top right -> **New repository**.
3.  Name it: `portfolio` (or `yourusername.github.io` if you want that exact URL).
4.  Public is fine.
5.  Click **Create repository**.

### Step 3: Push Code
Copy the commands shown on GitHub under **"…or push an existing repository from the command line"**. They will look like this:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```
*(Replace the URL with the one GitHub gave you)*

### Step 4: Enable GitHub Pages
1.  Go to your repository **Settings** tab.
2.  Click **Pages** in the left sidebar.
3.  Under **Source**, select **Deploy from a branch**.
4.  Under **Branch**, select `main` and `/ (root)`.
5.  Click **Save**.

Wait about 1-2 minutes, and GitHub will show you your live URL!

---

## Option 2: Netlify Drop (Easiest / No Code)
If you don't want to use Git commands right now:

1.  Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2.  Open your file explorer to `C:\Users\ELCOT\Documents`.
3.  Drag and drop your entire `portfolio` folder onto the browser window.
4.  It will publish instantly.
5.  Click "Domain Settings" to rename the random URL to something like `vijayan-portfolio.netlify.app`.

---

## Important Note on Paths
Make sure all your images function correctly on the live site. Since we used relative paths (e.g., `images/profile.png`), they should work perfectly!
