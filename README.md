# Ahmed Zahid Akhundzada - Portfolio

A modern, interactive portfolio showcasing cloud engineering and DevSecOps expertise.

## 🚀 Features

- **Interactive 3D Hero Section** - Three.js powered cloud visualization
- **Professional Certifications** - AWS & Microsoft certifications display
- **Project Showcases** - Detailed AWS and Azure DevSecOps projects
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Modern UI/UX** - Glassmorphism effects and smooth animations
- **Accessibility** - Reduced motion support and proper ARIA labels

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router DOM
- **Styling**: Tailwind CSS, Custom CSS
- **3D Graphics**: Three.js
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Deployment**: Ready for Vercel/Netlify

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
portfolio/
├── Components/           # Reusable React components
│   ├── CertificationBadges.jsx
│   ├── Hero3D.jsx
│   ├── ProjectCard.jsx
│   └── SocialLinks.jsx
├── Pages/               # Page components
│   ├── Home.jsx
│   └── Projects.jsx
├── Layout.js           # Main layout wrapper
├── App.js              # Main app component
├── index.js            # Entry point
├── index.css           # Global styles
├── utils.js            # Utility functions
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── index.html          # HTML template
```

## 🎨 Customization

### Colors
The project uses a custom color palette defined in `tailwind.config.js`:
- AWS Orange: `#ff9900`
- Azure Blue: `#0078d4`
- GCP Blue: `#4285f4`

### Content Updates
- **Personal Info**: Update `Pages/Home.jsx` and `Layout.js`
- **Projects**: Modify `Pages/Projects.jsx`
- **Certifications**: Edit `Components/CertificationBadges.jsx`
- **Social Links**: Update `Components/SocialLinks.jsx`

## 🚀 Deployment

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy with default settings

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contact

- **Email**: zahidsammy95@gmail.com
- **LinkedIn**: [Your LinkedIn Profile]
- **GitHub**: [Your GitHub Profile]
- **Location**: Melbourne, Australia

---

Built with ❤️ by Ahmed Zahid Akhundzada
