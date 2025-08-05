# Pins India - Fashion Discovery App

## 🎯 Project Overview

**Pins India** is an advanced fashion discovery application that helps users find similar clothing items using AI-powered visual search. Built with modern web technologies and enhanced UX features.

## ✨ Features

### 🎤 Advanced Search Experience
- **Voice Search** with speech recognition
- **Smart Autocomplete** with real-time suggestions
- **Search History** with clear functionality
- **Filter Options** (Category, Price, Brand, Color)
- **Trending Tags** with animated chips

### 🎨 Visual Content Enhancement
- **Horizontal Scrollable Cards** with smooth animations
- **Hover Effects** with scale transformations
- **Badge System** (New, Trending, Editor's Pick)
- **Skeleton Loading** placeholders
- **Quick Action Buttons** (Save, Share)

### 🎉 Interactive Features
- **Undo Toast Notifications** with progress bars
- **Celebration Animations** for milestones
- **Native Web Share API** integration
- **Dark Mode Toggle** with proper functionality

### 👤 Personalization
- **User Greetings** with profile avatars
- **Location-aware Trending** sections
- **Smart Recommendations** based on user behavior
- **Personalized Style Tags**

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```sh
# Clone the repository
git clone https://github.com/mightynomandabs/PinsIndia.git

# Navigate to the project directory
cd PinsIndia

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:8080` or `http://localhost:8081`

## 🛠️ Technologies Used

- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Backend**: Supabase
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL (via Supabase)

## 📱 Features in Detail

### Enhanced Search
- Real-time autocomplete suggestions
- Voice search with speech recognition
- Search history with localStorage persistence
- Filter chips for categories, price, brand, and color
- Trending search tags with hot/editor's pick indicators

### Recommendation System
- Horizontal scrollable card grids
- Badge overlays for new, trending, and editor's pick items
- Hover effects with smooth scale animations
- Quick action buttons for save and share
- Skeleton loading states

### User Experience
- Undo toast notifications with 3-second timeout
- Celebration animations for milestones and achievements
- Dark mode toggle with proper state management
- User personalization with greetings and location awareness
- Native Web Share API for seamless sharing

### Accessibility
- ARIA labels and keyboard navigation
- High contrast mode support
- Screen reader optimization
- Reduced motion respect

## 🎨 Design System

The app uses a modern design system with:
- **Primary Colors**: Red gradient theme (#dc2626, #b91c1c, #991b1b)
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth transitions and micro-interactions
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## 📦 Project Structure

```
PinsIndia/
├── src/
│   ├── components/
│   │   ├── EnhancedSearch.tsx      # Advanced search with voice
│   │   ├── EnhancedRecommendations.tsx  # Horizontal scrollable cards
│   │   ├── UndoToast.tsx          # Toast notifications
│   │   ├── CelebrationAnimation.tsx # Milestone celebrations
│   │   └── [Other components]
│   ├── pages/
│   │   └── Index.tsx              # Main dashboard
│   └── index.css                  # Enhanced styling
├── public/
│   ├── pins-logo.svg             # Main logo
│   └── [Assets]
└── [Configuration files]
```

## 🚀 Deployment

### Vercel (Recommended)
```sh
npm run build
# Deploy to Vercel
```

### Netlify
```sh
npm run build
# Deploy to Netlify
```

### Manual Deployment
```sh
npm run build
# Serve the dist folder
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with modern React and TypeScript
- Enhanced with advanced UX features
- Powered by Supabase for backend services
- Styled with Tailwind CSS and shadcn/ui components
