
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Link, Profile, Social } from "@/types";
import ProfileSection from "@/components/ProfileSection";
import LinkCard from "@/components/LinkCard";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";

const ProfileView = () => {
  const { userId } = useParams<{ userId: string }>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [profile, setProfile] = useState<Profile>({
    name: "",
    bio: "",
    avatar: "",
  });
  
  const [links, setLinks] = useState<Link[]>([]);
  const [socials, setSocials] = useState<Social[]>([]);

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!userId) return;
      
      try {
        setLoading(true);
        const userDocRef = doc(db, "users", userId);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setProfile(userData.profile || { name: "", bio: "", avatar: "" });
          setLinks(userData.links || []);
          setSocials(userData.socials || []);
        } else {
          setError("This profile doesn't exist or has been removed.");
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
        setError("Failed to load profile data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserProfile();
  }, [userId]);

  const handleLinkClick = async (id: string) => {
    if (!userId) return;
    
    try {
      // Update locally for immediate feedback
      setLinks(
        links.map((link) =>
          link.id === id ? { ...link, clicks: link.clicks + 1 } : link
        )
      );
      
      // Update in Firestore
      const userDocRef = doc(db, "users", userId);
      const linkToUpdate = links.find(link => link.id === id);
      
      if (linkToUpdate) {
        await updateDoc(userDocRef, {
          [`links`]: links.map(link => 
            link.id === id ? { ...link, clicks: link.clicks + 1 } : link
          )
        });
      }
    } catch (error) {
      console.error("Error updating link clicks:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
          <p className="text-muted-foreground mb-6">{error}</p>
          <a href="/" className="text-primary hover:underline">
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 md:py-12 bg-background">
      <div className="max-w-md mx-auto">
        <ProfileSection profile={profile} />
        
        <div className="my-8">
          {links.map((link) => (
            <LinkCard key={link.id} link={link} onClick={handleLinkClick} />
          ))}
        </div>
        
        {socials.length > 0 && <SocialLinks socials={socials} />}
        
        <Footer />
      </div>
    </div>
  );
};

export default ProfileView;
