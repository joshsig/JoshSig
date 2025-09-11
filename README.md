# Personal Website

A modern, responsive personal website built with React and Vite. Features a beautiful parallax background with animated dots, hero video section, about section with variable text sizing, and a contact form.

## Features

- 🎨 Modern UI design with gradient backgrounds
- ✨ Parallax scrolling effects with animated dots
- 🎥 Hero video section with fade in/out animations
- 📝 About section with variable text sizing and Lorem Ipsum content
- 📧 Contact form with modern styling
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development and builds
- 🎭 Smooth animations using Framer Motion

## Technologies Used

- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and development server
- **Framer Motion** - Animation library for smooth transitions
- **React Intersection Observer** - For scroll-triggered animations
- **CSS3** - Modern styling with gradients, backdrop filters, and animations

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd personal-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## Self-Hosting Deployment

### Option 1: Static Hosting (Recommended)

The website is a static site that can be hosted on any static hosting service:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload the `dist` folder** to your hosting service:
   - **Netlify**: Drag and drop the `dist` folder
   - **Vercel**: Connect your GitHub repo and deploy
   - **GitHub Pages**: Use GitHub Actions to build and deploy
   - **AWS S3**: Upload to an S3 bucket with static website hosting
   - **Your own server**: Upload to your web server's public directory

### Option 2: Docker Deployment

Create a `Dockerfile` in the project root:

```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;
    
    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;
        
        location / {
            try_files $uri $uri/ /index.html;
        }
    }
}
```

Build and run:
```bash
docker build -t personal-website .
docker run -p 80:80 personal-website
```

### Option 3: Simple HTTP Server

For local hosting or simple server deployment:

1. Build the project:
   ```bash
   npm run build
   ```

2. Serve the `dist` folder using any HTTP server:
   ```bash
   # Using Python
   cd dist
   python -m http.server 8000
   
   # Using Node.js serve
   npx serve dist
   
   # Using PHP
   cd dist
   php -S localhost:8000
   ```

## Customization

### Updating Content

- **Hero Section**: Edit `src/components/HeroSection.jsx`
- **About Section**: Modify the Lorem Ipsum text in `src/components/AboutSection.jsx`
- **Contact Information**: Update contact details in `src/components/ContactSection.jsx`
- **Colors and Styling**: Modify CSS files in each component directory

### Adding a Real Video

Replace the video placeholder in `src/components/HeroVideo.jsx`:

```jsx
<video
  className="hero-video"
  autoPlay
  muted
  loop
  playsInline
>
  <source src="/path/to/your/video.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
```

### SEO Optimization

Add meta tags to `index.html`:

```html
<meta name="description" content="Your personal website description">
<meta name="keywords" content="your, keywords, here">
<meta property="og:title" content="Your Name - Personal Website">
<meta property="og:description" content="Your description">
<meta property="og:image" content="/path/to/your/image.jpg">
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

The website is optimized for performance with:
- Code splitting
- Optimized images
- Minimal bundle size
- Efficient animations
- Responsive images

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to fork this project and customize it for your own use. If you make improvements, consider submitting a pull request!

## Support

If you encounter any issues or have questions, please open an issue on GitHub.