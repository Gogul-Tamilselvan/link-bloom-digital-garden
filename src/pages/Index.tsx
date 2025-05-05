
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import LoginButton from "@/components/LoginButton";
import Footer from "@/components/Footer";

const Index = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-8 md:py-12">
      <div className="max-w-md mx-auto w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>LinkBloom</h1>
          <p className="text-muted-foreground mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.2s" }}>
            Create your professional link collection and share it with the world
          </p>
          
          <div className="space-y-6 animate-fade-in opacity-0" style={{ animationDelay: "0.3s" }}>
            <div className="glass-card p-8 rounded-xl shadow-md">
              <h2 className="text-2xl font-semibold mb-6">Sign in to get started</h2>
              <p className="text-muted-foreground mb-6">
                Connect with your Google account to create and manage your own link page.
              </p>
              <LoginButton />
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Index;
