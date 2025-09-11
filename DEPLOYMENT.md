# GitHub Pages Deployment Guide

## Prerequisites
- GitHub account
- Your custom domain (optional)
- Node.js and npm installed locally

## Step 1: Install Dependencies
```bash
cd personal-website
npm install
```

## Step 2: Configure for Your Domain

### For GitHub Pages subdomain (username.github.io):
1. Update `vite.config.js`:
   ```javascript
   base: '/JoshSig/', // Change to your repository name
   ```

### For Custom Domain:
1. Update `vite.config.js`:
   ```javascript
   base: '/', // Remove the base path for custom domain
   ```

2. Update `public/CNAME`:
   ```
   your-domain.com
   ```

3. Update `.github/workflows/deploy.yml`:
   ```yaml
   cname: your-domain.com  # Replace with your actual domain
   ```

## Step 3: GitHub Repository Setup

1. **Create GitHub Repository:**
   - Go to GitHub and create a new repository named `JoshSig`
   - Make it public (required for free GitHub Pages)

2. **Push Your Code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/JoshSig.git
   git push -u origin main
   ```

## Step 4: Enable GitHub Pages

1. **Go to Repository Settings:**
   - Navigate to your repository on GitHub
   - Click on "Settings" tab
   - Scroll down to "Pages" section

2. **Configure Source:**
   - Source: "GitHub Actions"
   - This will use the workflow we created

3. **For Custom Domain (Optional):**
   - In Pages settings, add your custom domain
   - GitHub will provide DNS records to configure

## Step 5: DNS Configuration (Custom Domain Only)

### If using a custom domain, configure these DNS records:

**For Apex Domain (your-domain.com):**
```
Type: A
Name: @
Value: 185.199.108.153
Value: 185.199.109.153
Value: 185.199.110.153
Value: 185.199.111.153
```

**For WWW Subdomain (www.your-domain.com):**
```
Type: CNAME
Name: www
Value: yourusername.github.io
```

## Step 6: Deploy

### Automatic Deployment (Recommended):
- Push to main branch triggers automatic deployment
- Check Actions tab for deployment status

### Manual Deployment:
```bash
npm run gh-pages
```

## Step 7: Verify Deployment

1. **GitHub Pages URL:**
   - `https://yourusername.github.io/JoshSig/`

2. **Custom Domain:**
   - `https://your-domain.com`

## Troubleshooting

### Common Issues:

1. **404 Errors:**
   - Check base path in `vite.config.js`
   - Ensure CNAME file is correct

2. **Assets Not Loading:**
   - Verify build output in `dist` folder
   - Check GitHub Actions logs

3. **Custom Domain Not Working:**
   - Verify DNS records are correct
   - Wait up to 24 hours for DNS propagation
   - Check domain in GitHub Pages settings

### Build Locally:
```bash
npm run build
npm run preview
```

## Security Notes

- Never commit sensitive information
- Use environment variables for API keys
- Enable HTTPS for custom domains

## Performance Optimization

- Images are optimized during build
- Code is minified and chunked
- Assets are cached with proper headers
