import { useState } from 'react';
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { AuthPage } from '@/components/AuthPage';
import { OnboardingFlow } from '@/components/OnboardingFlow';
import { EmailCapture } from '@/components/EmailCapture';
import { CameraUpload } from '@/components/CameraUpload';
import { StyleResults } from '@/components/StyleResults';
import { BottomNavigation } from '@/components/BottomNavigation';
import { EnhancedSearch } from '@/components/EnhancedSearch';
import { EnhancedUpload } from '@/components/EnhancedUpload';
import { SocialSharing } from '@/components/SocialSharing';
import { EnhancedRecommendations } from '@/components/EnhancedRecommendations';
import { UndoToast } from '@/components/UndoToast';
import { CelebrationAnimation } from '@/components/CelebrationAnimation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [showEmailCapture, setShowEmailCapture] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState('camera');
  const [searchImage, setSearchImage] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [styleScore, setStyleScore] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [showUndoToast, setShowUndoToast] = useState(false);
  const [undoAction, setUndoAction] = useState<(() => void) | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState('');
  const [celebrationType, setCelebrationType] = useState<'achievement' | 'milestone' | 'success'>('achievement');
  const { toast } = useToast();

  // Trending search tags
  const trendingTags = [
    { label: 'Summer Dresses', hot: true },
    { label: 'Sustainable Fashion', editorsPick: true },
    { label: 'Street Style', hot: true },
    { label: 'Minimalist', editorsPick: true },
    { label: 'Vintage', hot: true },
    { label: 'Athleisure', editorsPick: true }
  ];

  // Popular search queries
  const popularQueries = [
    'Summer dresses',
    'White sneakers',
    'Denim jacket',
    'Floral patterns',
    'Sustainable brands',
    'Vintage accessories'
  ];

  useEffect(() => {
    // Check for existing session on mount
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user || null);
      setIsLoading(false);
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAuthSuccess = (user: any, session: any) => {
    // User is now authenticated, proceed to main app
    setUser(user);
    setShowEmailCapture(false);
    setShowOnboarding(false);
    setIsNewUser(true);
    
    // Show welcome toast for new users
    toast({
      title: "Welcome to Pins! 🎉",
      description: "Ready to discover? Upload your first item!",
      duration: 3000,
    });

    // Award first achievement
    if (isNewUser) {
      setAchievements(['First Upload']);
      setStyleScore(10);
    }
  };

  const handleEmailSubmitted = () => {
    setShowEmailCapture(false);
    setShowOnboarding(true);
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
  };

  const handleImageCapture = (imageUrl: string) => {
    setSearchImage(imageUrl);
    setShowResults(true);
  };

  const handleBackToCamera = () => {
    setShowResults(false);
    setSearchImage(null);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setShowEmailCapture(false);
    setShowOnboarding(false);
    setShowResults(false);
    setSearchImage(null);
    setActiveTab('camera');
  };

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setSelectedImage(URL.createObjectURL(file));
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI analysis
    setTimeout(() => {
      setAiAnalysis('Detected: Summer dress, floral pattern, casual style');
    }, 1000);

    // Simulate processing
    setTimeout(() => {
      setUploadProgress(100);
      setIsUploading(false);
      handleImageCapture(URL.createObjectURL(file));
      clearInterval(interval);
      
      // Award achievements
      if (achievements.length === 0) {
        setAchievements(['First Upload', 'Style Explorer']);
        setStyleScore(prev => prev + 25);
        toast({
          title: "Achievement Unlocked! 🏆",
          description: "First Upload - You're on your way to becoming a style guru!",
          duration: 4000,
        });
      }
    }, 2000);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowSearchSuggestions(false);
    // Implement search functionality
    toast({
      title: "Searching...",
      description: `Looking for "${query}"`,
    });
  };

  const handleShare = (platform: string) => {
    const shareData = {
      title: 'Check out this style on Pins!',
      text: 'I found this amazing fashion item using Pins AI discovery.',
      url: window.location.href
    };

    if (navigator.share && platform === 'native') {
      navigator.share(shareData);
    } else {
      // Fallback for specific platforms
      const urls = {
        whatsapp: `https://wa.me/?text=${encodeURIComponent(shareData.text + ' ' + shareData.url)}`,
        instagram: 'https://instagram.com',
        pinterest: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareData.url)}&description=${encodeURIComponent(shareData.text)}`
      };
      
      if (urls[platform as keyof typeof urls]) {
        window.open(urls[platform as keyof typeof urls], '_blank');
      }
    }
  };

  const showUndoNotification = (message: string, undoFn: () => void) => {
    setUndoAction(() => undoFn);
    setShowUndoToast(true);
    setTimeout(() => setShowUndoToast(false), 3000);
  };

  const showCelebrationNotification = (message: string, type: 'achievement' | 'milestone' | 'success') => {
    setCelebrationMessage(message);
    setCelebrationType(type);
    setShowCelebration(true);
  };

  const handleUndo = () => {
    if (undoAction) {
      undoAction();
      setShowUndoToast(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 mx-auto border-4 border-pins-burgundy border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }
  
  // If user is authenticated but still showing email capture, skip to main app
  if (showEmailCapture) {
    setShowEmailCapture(false);
  }

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  const renderContent = () => {
    if (showResults && searchImage) {
      return (
        <StyleResults 
          searchImage={searchImage} 
          onBack={handleBackToCamera}
        />
      );
    }

    switch (activeTab) {
      case 'discover':
        return (
          <div className="p-6 space-y-6">
            {/* Enhanced Search */}
            <EnhancedSearch onSearch={handleSearch} user={user} />

            {/* Enhanced Recommendations */}
            <EnhancedRecommendations
              title="Recommended for You"
              subtitle="Based on your style preferences"
              items={[
                { id: 1, title: 'Summer Dress', subtitle: 'Floral pattern, casual', badge: 'New', price: '$89', brand: 'Zara' },
                { id: 2, title: 'Denim Jacket', subtitle: 'Classic style, versatile', badge: 'Trending', price: '$120', brand: 'Levi\'s' },
                { id: 3, title: 'White Sneakers', subtitle: 'Comfortable, stylish', badge: 'Editor\'s Pick', price: '$95', brand: 'Nike' },
                { id: 4, title: 'Floral Blouse', subtitle: 'Elegant, office-ready', price: '$65', brand: 'H&M' },
                { id: 5, title: 'Leather Bag', subtitle: 'Premium quality, spacious', badge: 'New', price: '$150', brand: 'Coach' },
                { id: 6, title: 'Sunglasses', subtitle: 'Trendy, UV protection', price: '$45', brand: 'Ray-Ban' }
              ]}
              onItemClick={(item) => {
                showUndoNotification(`Added ${item.title} to favorites`, () => {
                  // Undo logic here
                });
              }}
            />
            
            {/* Quick actions */}
            <div className="bg-gradient-card rounded-xl p-4 space-y-3 shadow-soft">
              <h3 className="font-semibold text-foreground">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-12 flex items-center gap-2" onClick={() => setActiveTab('camera')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  </svg>
                  Find Similar
                </Button>
                <Button variant="outline" className="h-12 flex items-center gap-2" onClick={() => setActiveTab('closet')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  My Closet
                </Button>
              </div>
            </div>
          </div>
        );

      case 'camera':
        return (
          <EnhancedUpload 
            onImageUpload={handleFileUpload}
            isNewUser={isNewUser}
            onSeeExamples={() => setActiveTab('discover')}
          />
        );

      case 'favorites':
        return (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-gradient-primary rounded-full flex items-center justify-center animate-float">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Your Favorites</h2>
                <p className="text-muted-foreground">Items you've loved are saved here</p>
              </div>
            </div>
            
            {/* Style Score & Achievements */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-4 text-center shadow-soft">
                <div className="text-2xl font-bold text-pins-burgundy">{styleScore}</div>
                <div className="text-xs text-muted-foreground">Style Score</div>
              </Card>
              <Card className="p-4 text-center shadow-soft">
                <div className="text-2xl font-bold text-pins-burgundy">{achievements.length}</div>
                <div className="text-xs text-muted-foreground">Achievements</div>
              </Card>
            </div>

            {/* Achievements */}
            {achievements.length > 0 && (
              <Card className="p-4 shadow-soft">
                <h3 className="font-semibold mb-3 text-foreground">Your Achievements</h3>
                <div className="space-y-2">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <span className="text-yellow-500">🏆</span>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}
            
            {/* Recent activity */}
            <Card className="p-4 shadow-soft">
              <h3 className="font-semibold mb-3 text-foreground">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-2 h-2 bg-pins-burgundy rounded-full"></div>
                  <span>Start discovering items to see them here</span>
                </div>
              </div>
            </Card>
            
            <div className="space-y-3">
              <Button variant="hero" className="w-full" onClick={() => setActiveTab('camera')}>
                Start Discovering
              </Button>
              <Button variant="outline" className="w-full" onClick={() => setActiveTab('discover')}>
                Browse Trends
              </Button>
            </div>
          </div>
        );

      case 'closet':
        return (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
            <div className="w-20 h-20 mx-auto bg-gradient-card rounded-full flex items-center justify-center animate-float">
              <svg className="w-10 h-10 text-pins-burgundy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Virtual Closet</h2>
                <p className="text-muted-foreground">Organize your wardrobe and create outfits</p>
              </div>
            </div>
            
            {/* Closet categories */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Tops', icon: '👕', count: 0 },
                { name: 'Bottoms', icon: '👖', count: 0 },
                { name: 'Dresses', icon: '👗', count: 0 },
                { name: 'Shoes', icon: '👠', count: 0 },
                { name: 'Accessories', icon: '👜', count: 0 },
                { name: 'Outerwear', icon: '🧥', count: 0 }
              ].map((category) => (
                <Card key={category.name} className="p-4 text-center shadow-soft hover:shadow-floating transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <h3 className="font-semibold text-sm text-foreground">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} items</p>
                </Card>
              ))}
            </div>
            
            {/* Quick actions */}
            <Card className="p-4 shadow-soft">
              <h3 className="font-semibold mb-3 text-foreground">Outfit Suggestions</h3>
              <p className="text-sm text-muted-foreground mb-4">Upload items to get personalized outfit combinations</p>
              <div className="space-y-2">
                <Button variant="pins" className="w-full" onClick={() => setActiveTab('camera')}>
                  Add New Item
                </Button>
                <Button variant="outline" className="w-full">
                  Create Outfit
                </Button>
              </div>
            </Card>
          </div>
        );

      case 'profile':
        return (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-4">
              <div className="w-24 h-24 mx-auto bg-gradient-hero rounded-full flex items-center justify-center shadow-floating">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Your Profile</h2>
                <p className="text-muted-foreground">Personalize your fashion discovery experience</p>
              </div>
            </div>
            
            {/* Profile stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center shadow-soft">
                <div className="text-2xl font-bold text-pins-burgundy">0</div>
                <div className="text-xs text-muted-foreground">Searches</div>
              </Card>
              <Card className="p-4 text-center shadow-soft">
                <div className="text-2xl font-bold text-pins-burgundy">0</div>
                <div className="text-xs text-muted-foreground">Saved</div>
              </Card>
              <Card className="p-4 text-center shadow-soft">
                <div className="text-2xl font-bold text-pins-burgundy">0</div>
                <div className="text-xs text-muted-foreground">Outfits</div>
              </Card>
            </div>
            
            {/* Settings */}
            <div className="space-y-3">
              <Card className="p-4 shadow-soft">
                <h3 className="font-semibold text-foreground mb-3">Appearance</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center py-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-foreground">Dark Mode</span>
                      {isDarkMode && (
                        <span className="text-xs text-muted-foreground">(Active)</span>
                      )}
                    </div>
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`w-12 h-6 rounded-full relative transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 ${
                        isDarkMode ? 'bg-red-600' : 'bg-gray-200'
                      }`}
                      aria-label={isDarkMode ? 'Disable dark mode' : 'Enable dark mode'}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300 shadow-sm ${
                        isDarkMode ? 'right-0.5' : 'left-0.5'
                      }`}></div>
                    </button>
                  </div>
                </div>
              </Card>
              
              <SocialSharing onShare={handleShare} />
              
              <Card className="p-4 shadow-soft">
                <h3 className="font-semibold text-foreground mb-3">About</h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Welcome to Pins - your fashion discovery companion!</p>
                    <Button 
                      variant="hero" 
                      className="w-full justify-between"
                      onClick={handleSignOut}
                    >
                      <span>Sign Out</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Enhanced Header */}
      <header className="bg-card border-b border-border p-4 shadow-soft">
        <div className="flex items-center justify-center">
          <h1 className="text-2xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Pins
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 overflow-y-auto">
        {renderContent()}
      </main>

      {/* Enhanced Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
      />

      {/* Undo Toast */}
      {showUndoToast && (
        <UndoToast
          message="Item added to favorites"
          onUndo={handleUndo}
          onClose={() => setShowUndoToast(false)}
        />
      )}

      {/* Celebration Animation */}
      {showCelebration && (
        <CelebrationAnimation
          message={celebrationMessage}
          type={celebrationType}
          onComplete={() => setShowCelebration(false)}
        />
      )}
    </div>
  );
};

export default Index;