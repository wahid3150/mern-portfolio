# MERN Stack Developer Portfolio

A modern, professional portfolio website built with **React 19**, **TypeScript**, **Tailwind CSS**, and **Vite**. This is a frontend-only application showcasing a MERN Stack Developer's skills, experience, and projects.

![Portfolio Preview](https://img.shields.io/badge/React-19.2.1-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue?logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.14-06B6D4?logo=tailwindcss) ![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?logo=vite)

## 🌟 Features

- **Modern Design**: Clean, professional interface with emerald green and slate color scheme
- **Advanced Animations**: Smooth scroll-triggered animations, floating elements, and micro-interactions
- **Responsive Layout**: Fully responsive design optimized for mobile, tablet, and desktop
- **Custom Notifications**: Toast notification system with success, error, info, and warning types
- **Performance Optimized**: Fast load times and smooth interactions
- **TypeScript Support**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development

## 📋 Sections

The portfolio includes the following sections:

- **Hero**: Eye-catching introduction with tech stack showcase and CTA buttons
- **About**: Professional background and key highlights
- **Skills**: 6 skill categories with proficiency indicators
- **Experience**: Professional work experience timeline
- **Services**: Service offerings for potential clients
- **Certifications**: Professional credentials and certifications
- **Education**: Academic background
- **Contact**: Multiple contact methods and social links

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **pnpm** (v10 or higher) - [pnpm Installation Guide](https://pnpm.io/installation)
- **Git** - [Download](https://git-scm.com/)

### Installation Steps

#### 1. Clone the Repository

```bash
git clone https://github.com/wahid3150/mern-portfolio.git
cd mern-portfolio
```

#### 2. Install Dependencies

Using **pnpm** (recommended):

```bash
pnpm install
```

Or using **npm**:

```bash
npm install
```

#### 3. Start the Development Server

Using **pnpm**:

```bash
pnpm dev
```

Or using **npm**:

```bash
npm run dev
```

The application will start on `http://localhost:5173` (Vite default port).

#### 4. Open in Browser

Open your web browser and navigate to:

```
http://localhost:5173
```

## 📁 Project Structure

```
mern-portfolio/
├── client/
│   ├── public/
│   │   └── images/              # Static images and assets
│   │       └── profile.png      # Profile picture
│   ├── src/
│   │   ├── components/          # Reusable React components
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Certifications.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Notification.tsx
│   │   │   └── ui/              # shadcn/ui components
│   │   ├── contexts/            # React contexts
│   │   │   ├── ThemeContext.tsx
│   │   │   └── NotificationContext.tsx
│   │   ├── pages/               # Page components
│   │   │   └── Home.tsx
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # Entry point
│   │   └── index.css            # Global styles and animations
│   └── index.html               # HTML template
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── vite.config.ts               # Vite configuration
└── README.md                    # This file
```

## 🛠️ Available Scripts

### Development

Start the development server with hot module replacement:

```bash
pnpm dev
```

### Build

Build the project for production:

```bash
pnpm build
```

The optimized build will be generated in the `dist/` directory.

### Preview

Preview the production build locally:

```bash
pnpm preview
```

### Type Checking

Run TypeScript type checking:

```bash
pnpm check
```

### Format Code

Format code using Prettier:

```bash
pnpm format
```

## 🎨 Customization

### Update Personal Information

Edit the following files to customize your portfolio:

1. **Hero Section** - `client/src/components/Hero.tsx`
   - Update your name, title, and description
   - Modify tech stack badges

2. **About Section** - `client/src/components/About.tsx`
   - Update your bio and highlights

3. **Skills Section** - `client/src/components/Skills.tsx`
   - Add or remove skill categories
   - Update proficiency levels

4. **Experience Section** - `client/src/components/Experience.tsx`
   - Add your work experience
   - Update company names and achievements

5. **Contact Section** - `client/src/components/Contact.tsx`
   - Update email address
   - Update phone number
   - Update social media links

### Update Profile Picture

Replace the profile picture at `client/public/images/profile.png` with your own image. Ensure the image is:
- Square format (recommended 400x400px or larger)
- High quality (JPG or PNG)
- Optimized for web

### Customize Colors

Edit `client/src/index.css` to change the color scheme:

```css
:root {
  --primary: var(--color-emerald-700);
  --primary-foreground: var(--color-emerald-50);
  /* ... other colors ... */
}
```

### Modify Animations

Animations are defined in `client/src/index.css`. You can:
- Adjust animation duration
- Change animation timing functions
- Add new custom animations

## 📦 Dependencies

### Core Dependencies

- **React 19.2.1** - UI library
- **React DOM 19.2.1** - DOM rendering
- **TypeScript 5.6.3** - Type safety
- **Vite 7.1.7** - Build tool and dev server
- **Tailwind CSS 4.1.14** - Utility-first CSS framework

### UI & Components

- **shadcn/ui** - High-quality React components
- **Radix UI** - Unstyled, accessible component primitives
- **Lucide React** - Beautiful icon library

### Utilities

- **Wouter** - Lightweight client-side router
- **Framer Motion** - Animation library
- **Sonner** - Toast notifications
- **Zod** - TypeScript-first schema validation

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically detect the Vite configuration
4. Click "Deploy"

```bash
# Install Vercel CLI (optional)
npm i -g vercel

# Deploy
vercel
```

### Deploy to Netlify

1. Build the project:
   ```bash
   pnpm build
   ```

2. Connect your GitHub repository to Netlify
3. Set build command: `pnpm build`
4. Set publish directory: `dist`

### Deploy to GitHub Pages

1. Update `vite.config.ts` with your repository name
2. Build the project:
   ```bash
   pnpm build
   ```

3. Deploy using GitHub Pages

## 🔧 Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically use the next available port. Check the terminal output for the correct URL.

### Dependencies Installation Issues

Clear cache and reinstall:

```bash
# Using pnpm
pnpm store prune
pnpm install

# Using npm
npm cache clean --force
npm install
```

### TypeScript Errors

Run type checking to identify issues:

```bash
pnpm check
```

### Build Fails

Ensure all dependencies are installed and up to date:

```bash
pnpm install
pnpm build
```

## 📝 Environment Variables

This is a frontend-only application and doesn't require environment variables for basic functionality. However, if you need to add API endpoints or third-party services, create a `.env` file:

```env
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=your-analytics-id
```

Access environment variables in your code:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Wahid Ali**
- Email: wahidali3150@gmail.com
- GitHub: [@wahid3150](https://github.com/wahid3150)
- LinkedIn: [wahidanon](https://linkedin.com/in/wahidanon)

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI library
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [Vite](https://vitejs.dev/) - Build tool
- [shadcn/ui](https://ui.shadcn.com/) - Component library
- [Lucide React](https://lucide.dev/) - Icon library

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Open an issue on GitHub
3. Contact me at wahidali3150@gmail.com

## 🚀 Future Enhancements

Planned features for future versions:

- [ ] Dark mode toggle
- [ ] Blog/Articles section
- [ ] Project showcase with GitHub integration
- [ ] Contact form with email notifications
- [ ] Testimonials carousel
- [ ] Multi-language support
- [ ] SEO optimization
- [ ] Analytics integration

---

**Last Updated:** January 2025

**Version:** 1.0.0

Made with ❤️ by Wahid Ali
