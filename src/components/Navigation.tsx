import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/ramya constructions logo.png";
import {
  Menu,
  X,
  Home,
  Building2,
  Users,
  Phone,
  Info,
  LogIn,
  LogOut,
  User,
  FileText,
  TrendingUp,
  ChevronDown,
  Briefcase
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  // Check if we're on the homepage
  const isHomepage = location.pathname === "/";

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const publicNavItems = [
    { name: "Homeee", href: "/", icon: Home },
    { name: "Projects", href: "/projects", icon: Building2 },
    { name: "About", href: "/about", icon: Info },
    { name: "Agents", href: "/agents", icon: Users },
    { name: "Contact", href: "/contact", icon: Phone },
  ];

  const portfolioItems = [
    { name: "My Units", href: "/my-units", icon: Building2 },
    { name: "Investment Tracker", href: "/sip", icon: TrendingUp },
    { name: "Agreements", href: "/agreements", icon: FileText },
  ];

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    setIsPortfolioOpen(false);
  };

  const handlePortfolioItemClick = () => {
    setIsPortfolioOpen(false);
    setIsMenuOpen(false);
  };

  const isPortfolioActive = portfolioItems.some(item => location.pathname === item.href);

  // Determine navbar background based on scroll and page
  const getNavbarBackground = () => {
    if (!isHomepage) {
      return "bg-white shadow-sm"; // Solid background on other pages
    }
    return isScrolled ? "bg-white shadow-sm" : "bg-transparent";
  };

  // Determine text colors based on scroll and page
  const getTextColorClass = (isActive: boolean) => {
    if (!isHomepage || isScrolled) {
      return isActive ? "nav-item-active" : "nav-item-professional";
    }
    // On homepage when not scrolled - white text
    return isActive 
      ? "text-orange-400 bg-white/20" 
      : "text-white hover:text-orange-300 hover:bg-white/10";
  };

  const getMobileTextColorClass = (isActive: boolean) => {
    if (!isHomepage || isScrolled || isMenuOpen) {
      return isActive 
        ? "bg-primary/10 text-primary" 
        : "text-muted-foreground hover:text-foreground hover:bg-muted";
    }
    // On homepage when not scrolled and menu not open - white text
    return isActive
      ? "bg-white/20 text-orange-400"
      : "text-white hover:text-orange-300 hover:bg-white/10";
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getNavbarBackground()}`}>
      <div className="container-professional">
        <div className="flex items-center h-20 gap-4">
          {/* Logo - Left Side */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 flex-shrink-0">
            <img
              src={logo}
              alt="Ramya Constructions logo"
              className="w-32 h-auto md:w-36 lg:w-40 object-contain bg-transparent"
              style={{ backgroundColor: 'transparent', marginTop: '-4px' }}
            />
          </Link>

          {/* Desktop Navigation - Center */}
          <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
            {publicNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${getTextColorClass(isActive)}`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.name}
                </Link>
              );
            })}

            {/* Portfolio Dropdown - Only show when authenticated */}
            {isAuthenticated && (
              <div
                className="relative"
                onMouseEnter={() => setIsPortfolioOpen(true)}
                onMouseLeave={() => setIsPortfolioOpen(false)}
              >
                <button
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isPortfolioActive 
                      ? (isHomepage && !isScrolled ? "text-orange-400 bg-white/20" : "nav-item-active")
                      : (isHomepage && !isScrolled ? "text-white hover:text-orange-300 hover:bg-white/10" : "nav-item-professional")
                  }`}
                >
                  <Briefcase className="w-4 h-4 mr-2" />
                  Portfolio
                  <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-200 ${isPortfolioOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <div
                  className={`absolute top-full left-0 w-48 bg-white rounded-lg shadow-lg border border-border transition-all duration-200 ${
                    isPortfolioOpen
                      ? 'opacity-100 visible translate-y-0'
                      : 'opacity-0 invisible -translate-y-2'
                  }`}
                  style={{
                    marginTop: '0.25rem',
                    transition: 'all 0.2s ease-in-out'
                  }}
                >
                  <div className="py-2">
                    {portfolioItems.map((item) => {
                      const isActive = location.pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setIsPortfolioOpen(false)}
                          className={`flex items-center px-4 py-3 text-sm font-medium transition-all duration-200 ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          }`}
                        >
                          <Icon className="w-4 h-4 mr-3" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Auth Section - Right Side */}
          <div className="hidden lg:flex items-center space-x-3 flex-shrink-0">
            {isAuthenticated ? (
              <>
                <div className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 ${
                  isHomepage && !isScrolled ? "bg-white/10 text-white" : "bg-muted text-foreground"
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
                    isHomepage && !isScrolled ? "bg-white/20" : "bg-primary/10"
                  }`}>
                    <User className={`w-4 h-4 ${
                      isHomepage && !isScrolled ? "text-orange-300" : "text-primary"
                    }`} />
                  </div>
                  <span className="text-sm font-medium">
                    <span className={isHomepage && !isScrolled ? "text-orange-300" : "text-primary"}>
                      {user?.username}
                    </span>
                  </span>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className={`transition-all duration-200 ${
                    isHomepage && !isScrolled
                      ? "border-white/30 text-white hover:text-orange-300 hover:border-orange-400/50"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button className={`btn-gold transition-all duration-200 ${
                  isHomepage && !isScrolled ? "bg-orange-500 hover:bg-orange-600" : ""
                }`}>
                  <LogIn className="w-4 h-4 mr-2" />
                  Login
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden ml-auto">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isHomepage && !isScrolled
                  ? "text-white hover:text-orange-300 hover:bg-white/10"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`lg:hidden border-t ${
            isHomepage && !isScrolled ? "border-white/20 bg-black/90" : "border-border bg-white/95"
          } backdrop-blur-md`}>
            <div className="px-4 py-6 space-y-2">
              {publicNavItems.map((item) => {
                const isActive = location.pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${getMobileTextColorClass(isActive)}`}
                  >
                    <Icon className="w-4 h-4 mr-3" />
                    {item.name}
                  </Link>
                );
              })}

              {/* Mobile Portfolio Section */}
              {isAuthenticated && (
                <div>
                  <button
                    onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isPortfolioActive
                        ? (isHomepage && !isScrolled ? "bg-white/20 text-orange-400" : "bg-primary/10 text-primary")
                        : (isHomepage && !isScrolled ? "text-white hover:text-orange-300 hover:bg-white/10" : "text-muted-foreground hover:text-foreground hover:bg-muted")
                    }`}
                  >
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-3" />
                      Portfolio
                    </div>
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isPortfolioOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isPortfolioOpen && (
                    <div className="ml-6 mt-2 space-y-1">
                      {portfolioItems.map((item) => {
                        const isActive = location.pathname === item.href;
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.name}
                            to={item.href}
                            onClick={handlePortfolioItemClick}
                            className={`flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                              isActive
                                ? "bg-primary/10 text-primary"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            }`}
                          >
                            <Icon className="w-4 h-4 mr-3" />
                            {item.name}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Mobile Auth */}
              <div className={`border-t pt-4 mt-4 ${
                isHomepage && !isScrolled ? "border-white/20" : "border-border"
              }`}>
                {isAuthenticated ? (
                  <>
                    <div className={`flex items-center px-4 py-3 rounded-lg mb-3 ${
                      isHomepage && !isScrolled ? "bg-white/10 text-white" : "bg-muted"
                    }`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                        isHomepage && !isScrolled ? "bg-white/20" : "bg-primary/10"
                      }`}>
                        <User className={`w-4 h-4 ${
                          isHomepage && !isScrolled ? "text-orange-300" : "text-primary"
                        }`} />
                      </div>
                      <span className="text-sm font-medium">
                        Welcome, <span className={isHomepage && !isScrolled ? "text-orange-300" : "text-primary"}>
                          {user?.username}
                        </span>
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className={`w-full text-left flex items-center px-4 py-3 text-sm rounded-lg transition-all duration-200 ${
                        isHomepage && !isScrolled
                          ? "text-white hover:text-orange-300 hover:bg-white/10"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted"
                      }`}
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center w-full"
                  >
                    <Button className="btn-gold w-full">
                      <LogIn className="w-4 h-4 mr-2" />
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;