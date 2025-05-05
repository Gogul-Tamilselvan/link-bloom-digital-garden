
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { LogIn, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginButton = () => {
  const { user, signInWithGoogle, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = async () => {
    await signInWithGoogle();
    navigate("/dashboard");
  };

  return (
    <div className="flex justify-center animate-fade-in opacity-0" style={{ animationDelay: "0.3s" }}>
      {user ? (
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <img 
              src={user.photoURL || ""} 
              alt={user.displayName || "User"} 
              className="w-6 h-6 rounded-full"
            />
            <span className="text-sm">{user.displayName}</span>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={signOut} 
            disabled={loading}
            className="flex gap-2 items-center"
          >
            <LogOut size={16} />
            Sign Out
          </Button>
        </div>
      ) : (
        <Button 
          onClick={handleSignIn} 
          disabled={loading}
          className="flex gap-2 items-center"
        >
          <LogIn size={16} />
          Sign in with Google
        </Button>
      )}
    </div>
  );
};

export default LoginButton;
