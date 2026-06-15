import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Building2,
  HelpCircle,
  Mail,
  Newspaper,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";

interface PublicSidebarProps {
  isOpen?: boolean;
  setIsOpen?: (open: boolean) => void;
}

const PublicSidebar = ({ isOpen: controlledIsOpen, setIsOpen: controlledSetIsOpen }: PublicSidebarProps) => {
  const location = useLocation();
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const isOpen = controlledIsOpen ?? internalIsOpen;
  const setIsOpen = controlledSetIsOpen ?? setInternalIsOpen;

  const isActive = (href: string) => location.pathname === href;

  const handleNavClick = (scrollToTop = true) => {
    setIsOpen(false);
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLogout = () => {
    logout();
    toast({ title: "Logged out successfully" });
    navigate("/signin");
    setIsOpen(false);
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
    <>
      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-background border-r border-border transition-transform duration-300 z-40 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } flex flex-col overflow-y-auto`}
      >
        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {publicNavItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);


            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => handleNavClick()}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  active
                    ? "bg-blue-900 text-white border-l-4 border-blue-900"
                    : "text-white bg-blue-900 hover:bg-logo-gold hover:text-black"
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="font-medium text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Auth Section */}
        <div className="border-t border-border p-4">
          {user ? (
            <div className="space-y-3">
              <div className="px-4 py-2 text-xs font-semibold text-foreground/70">
                {user.email}
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full justify-start gap-2 text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : null}
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default PublicSidebar;
