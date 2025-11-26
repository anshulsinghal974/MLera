# MLera - Machine Learning Education Platform

A modern, interactive web platform for learning Machine Learning concepts with comprehensive courses, challenges, and visualizations.

## Features

### Core Features
- **Comprehensive Learning Path**: Structured courses from beginner to advanced
- **Interactive Visualizations**: Hands-on ML visualizations with adjustable parameters
- **Progress Tracking**: Monitor your learning journey with detailed progress indicators
- **Challenges**: Test your skills with practical ML challenges
- **Achievements System**: Unlock achievements as you progress
- **Buddy System**: Connect with peers and form study groups
- **ML Lexicon**: Comprehensive dictionary of ML terms and concepts
- **Dark Mode**: Full dark mode support for comfortable learning

### Unique Features

1. **Interactive ML Visualizations**
   - Real-time linear regression visualization
   - Adjustable parameters (slope, intercept, noise)
   - Dynamic graph updates using Recharts
   - Educational tooltips and explanations

2. **Advanced Progress Tracking**
   - Module-level progress tracking
   - Overall learning statistics
   - Visual progress bars and completion indicators
   - Time tracking and learning analytics

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Charts**: Recharts
- **Icons**: Lucide React
- **Theme Management**: next-themes

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd MLera
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
MLera/
├── app/
│   ├── achievements/      # Achievements page
│   ├── buddy/             # Buddy system page
│   ├── challenges/        # Challenges page
│   ├── learning-path/     # Learning path page
│   ├── lexicon/           # ML lexicon/dictionary
│   ├── my-courses/        # User courses page
│   ├── profile/           # User profile page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/
│   ├── MLVisualization.tsx    # Interactive ML visualization component
│   ├── Navbar.tsx              # Navigation bar
│   ├── ProgressTracker.tsx     # Progress tracking component
│   └── ThemeProvider.tsx        # Theme context provider
├── public/                # Static assets
└── package.json
```

## Deployment on Vercel

### Automatic Deployment

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

### Manual Deployment

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Environment Variables

No environment variables are required for basic functionality. If you plan to add authentication or API integrations, configure them in Vercel's project settings.

## Color Scheme

- **Light Mode**: Light blue (#e6f1ff) and white backgrounds
- **Dark Mode**: Dark blue (#0a1628) with gray accents
- **Primary Color**: Blue (#3b82f6 / #0079e6)
- **Accent Colors**: Green (success), Yellow (warnings), Red (errors)

## Navigation Structure

- Home
- Learning Path
- Challenges
- My Courses
- Achievements
- Buddy
- Lexicon
- Profile

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Future Enhancements

- User authentication and profiles
- Backend API integration
- Real-time collaboration features
- More interactive visualizations
- Mobile app version
- Video course integration
- Certificate generation

