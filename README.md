# JoshSig - Personal Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, Vite, and deployed on GitHub Pages.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **TypeScript**: Full TypeScript support for better development experience
- **Framer Motion**: Smooth animations and transitions
- **shadcn/ui**: Beautiful, accessible UI components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **GitHub Pages**: Automated deployment with GitHub Actions

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: GitHub Pages, GitHub Actions

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/joshsig/joshsig.git
cd joshsig
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🚀 Deployment

This project is automatically deployed to GitHub Pages using GitHub Actions. The deployment is triggered on every push to the main branch.

### Manual Deployment

To deploy manually:

1. Build the project:
```bash
npm run build
```

2. The built files will be in the `dist` directory, ready for deployment.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/            # shadcn/ui components
│   ├── Header.tsx     # Navigation header
│   ├── Hero.tsx       # Hero section
│   ├── About.tsx      # About section
│   ├── Projects.tsx   # Projects showcase
│   ├── Contact.tsx    # Contact form
│   └── Footer.tsx     # Footer
├── lib/               # Utility functions
├── App.tsx           # Main app component
└── main.tsx          # App entry point
```

## 🎨 Customization

### Colors and Theming

The project uses CSS custom properties for theming. You can customize colors in `src/index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --secondary: 210 40% 96%;
  /* ... other color variables */
}
```

### Content

Update the content in each component file:
- `src/components/Hero.tsx` - Hero section content
- `src/components/About.tsx` - About section content
- `src/components/Projects.tsx` - Projects showcase
- `src/components/Contact.tsx` - Contact information

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/joshsig/joshsig/issues).

## 📧 Contact

Josh - [@joshsig](https://github.com/joshsig) - josh@example.com

Project Link: [https://github.com/joshsig/joshsig](https://github.com/joshsig/joshsig)