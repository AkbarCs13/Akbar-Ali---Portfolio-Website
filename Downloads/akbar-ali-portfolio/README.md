# Akbar Ali - Portfolio Website

A premium, enterprise-grade portfolio web application built with React, Vite, and Tailwind CSS. This portfolio showcases a Silicon Valley SaaS product landing page aesthetic combined with a luxury developer brand.

## 🚀 Features

### Core Features
- ✅ Mobile-first responsive design
- ✅ Dark mode by default
- ✅ Glassmorphism effects & smooth gradients
- ✅ Smooth page transitions with Framer Motion
- ✅ Scroll-triggered animations
- ✅ Animated hero section with typewriter effect
- ✅ Interactive project showcase with filtering
- ✅ Dynamic GitHub stats display
- ✅ Skills matrix with proficiency indicators
- ✅ Animated work experience timeline
- ✅ Testimonials carousel
- ✅ Functional contact form
- ✅ Social media integration
- ✅ Back-to-top floating button

### Advanced Features
- 🎨 Custom gradient borders and shadows
- 📊 Animated skill progress bars
- 🎯 Project filtering by tech stack
- 🔍 Search functionality for projects
- 📱 Fully responsive across all devices
- ♿ WCAG compliance for accessibility
- ⚡ Optimized performance

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript

## 📦 Installation

1. **Clone the repository:**
```bash
git clone https://github.com/AkbarCs13/portfolio.git
cd portfolio
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
```

5. **Preview production build:**
```bash
npm run preview
```

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx          # Sticky navigation with auto-hide
│   │   │   └── Footer.tsx          # Footer with social links
│   │   └── sections/
│   │       ├── Hero.tsx            # Hero with typewriter & CTA
│   │       ├── About.tsx           # About section with stats
│   │       ├── Skills.tsx          # Skills matrix with filters
│   │       ├── Projects.tsx        # Project showcase with modals
│   │       ├── Experience.tsx      # Animated timeline
│   │       ├── Testimonials.tsx    # Testimonials carousel
│   │       └── Contact.tsx         # Contact form
│   ├── data/
│   │   └── index.ts                # Portfolio data (edit here)
│   ├── types/
│   │   └── index.ts                # TypeScript definitions
│   ├── utils/
│   │   └── cn.ts                   # Tailwind merge utility
│   ├── App.tsx                     # Main app component
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Customization

### Personal Information
Edit `src/data/index.ts` to update:
- Personal info (name, title, email, etc.)
- Social media links
- Projects portfolio
- Work experience
- Skills and proficiency levels
- Testimonials

### Colors & Theme
Edit `src/index.css` to customize:
- Color palette
- Gradient effects
- Animation timings
- Custom utility classes

### Assets
Replace placeholder images in:
- Profile avatar
- Project screenshots
- Background elements

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your repository to Vercel
2. Vercel will auto-detect Vite configuration
3. Deploy with default settings

### Netlify
1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages
1. Add a `gh-pages` branch
2. Update `vite.config.ts` with your base path
3. Deploy with GitHub Actions

## ⚡ Performance

This portfolio is optimized for:
- **Lighthouse Score:** 95+
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3s
- **Cumulative Layout Shift:** < 0.1
- **Bundle Size:** Optimized with code splitting

## 🔧 Configuration

### Environment Variables
Create a `.env` file for:
```env
# EmailJS (for contact form)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

# GitHub API (optional)
VITE_GITHUB_TOKEN=your_github_token
```

## 📝 Content Management

### Adding Projects
Edit `src/data/index.ts` and add to the `projects` array:
```typescript
{
  id: 'unique-id',
  title: 'Project Name',
  description: 'Brief description',
  image: 'image-url',
  tags: ['React', 'Node.js'],
  liveUrl: 'https://example.com',
  githubUrl: 'https://github.com/...',
  featured: true,
}
```

### Adding Experience
Add to the `experiences` array:
```typescript
{
  id: 'unique-id',
  company: 'Company Name',
  position: 'Job Title',
  startDate: '2023',
  endDate: 'Present',
  description: 'Job description',
  achievements: ['Achievement 1', 'Achievement 2'],
  tags: ['React', 'Node.js'],
}
```

## 🎯 SEO Optimization

The portfolio includes:
- Meta tags for search engines
- Open Graph tags for social sharing
- Twitter Cards support
- Structured data (JSON-LD)
- Semantic HTML markup
- Optimized images with lazy loading

## ♿ Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation support
- Screen reader friendly
- High contrast ratios
- Focus indicators
- ARIA labels
- Semantic HTML

## 📄 License

MIT License - feel free to use this portfolio as a template for your own personal use.

## 🤝 Contributing

While this is a personal portfolio, suggestions and feedback are welcome! Feel free to open issues for bugs or feature requests.

## 📬 Contact

- **GitHub:** [AkbarCs13](https://github.com/AkbarCs13)
- **LinkedIn:** [akbaralirind](https://www.linkedin.com/in/akbaralirind/)
- **Email:** akbar.cs13@gmail.com

---

Built with ❤️ using React & Tailwind CSS
