
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { LogIn, LogOut } from "lucide-react";

const LoginButton = () => {
  const { user, signInWithGoogle, signOut, loading } = useAuth();

  return (
    <div className="flex justify-center mt-4 animate-fade-in opacity-0" style={{ animationDelay: "0.3s" }}>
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
          onClick={signInWithGoogle} 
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
