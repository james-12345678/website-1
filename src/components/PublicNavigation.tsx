import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TransparentLogo } from "@/components/TransparentLogo";
import {
  Building2,
  HelpCircle,
  Mail,
  Menu,
  LogIn,
  LogOut,
  Newspaper,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";

interface PublicNavigationProps {
  onToggleSidebar?: () => void;
}

const PublicNavigation = ({ onToggleSidebar }: PublicNavigationProps) => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const isActive = (href: string) => location.pathname === href;

  const handleLogout = () => {
    logout();
    toast({ title: "Logged out successfully" });
    navigate("/signin");
  };

  const publicNavItems = [
    ...(user && String(user.role).toLowerCase() === 'admin' ? [{ name: "Admin Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }] : []),
    { name: "About", href: "/about", icon: Building2 },
    { name: "How it Works", href: "/how-it-works", icon: Building2 },
    { name: "Non Coders", href: "/non-coders", icon: Building2 },
    { name: "FAQs", href: "/faqs", icon: HelpCircle },
    { name: "Blog", href: "/blog", icon: Newspaper },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  return (
    <nav
      className="sticky top-0 z-30 w-full border-b border-blue-800 bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{ backgroundImage: 'url("https://cdn.builder.io/api/v1/image/assets%2F945c9498045d46559ef5d9406b9ff3a5%2Fae2df40d89434ca2a16838355c345107?format=webp&width=1920")' }}
    >
      {/* Semi-transparent overlay to ensure navigation item readability */}
      <div className="absolute inset-0 bg-blue-950/85 backdrop-blur-xs z-0" />

      <div className="w-full px-4 sm:px-6 relative z-10">
        <div className="flex h-14 sm:h-16 items-center gap-4">
          {/* Mobile Sidebar Toggle */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          {/* Logo Section */}
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <TransparentLogo
              src="https://cdn.builder.io/api/v1/image/assets%2F01aaafbc7f074afdb6150f2b0dae20f4%2Fc818f19f4765461fb1b491956fdd22f4?format=webp&width=800&height=1200"
              alt="SkillGo"
              className="h-12 sm:h-16 md:h-20 object-contain"
            />
          </Link>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-4 flex-1">
            {publicNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);


              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    active
                      ? "bg-white/20 text-white font-bold"
                      : "text-white bg-blue-900/50 hover:bg-logo-gold hover:text-black"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right side items */}
          <div className="flex items-center gap-1.5 sm:gap-3 ml-auto">
            {user ? (
              <>
                <div className="px-3 sm:px-4 py-2 text-[12px] sm:text-sm font-bold text-white">
                  {user.email}
                </div>
                <Button
                  onClick={handleLogout}
                  size="sm"
                  variant="ghost"
                  className="text-[12px] sm:text-sm px-3 sm:px-4 font-bold h-9 sm:h-10 text-white bg-white/10 hover:bg-white/20 hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            ) : (
              <Button
                asChild
                size="sm"
                variant="ghost"
                className="text-[12px] sm:text-sm px-3 sm:px-4 font-bold h-9 sm:h-10 text-white bg-white/10 hover:bg-white/20 hover:text-white"
              >
                <Link to="/signin">
                  <LogIn className="h-4 w-4" />
                  <span>Sign in</span>
                </Link>
              </Button>
            )}


          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavigation;
