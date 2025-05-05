
import { useState } from "react";
import ProfileSection from "@/components/ProfileSection";
import LinkCard from "@/components/LinkCard";
import SocialLinks from "@/components/SocialLinks";
import Footer from "@/components/Footer";
import LoginButton from "@/components/LoginButton";
import { Link, Profile, Social } from "@/types";
import { useAuth } from "@/hooks/useAuth";

const Index = () => {
  const { user } = useAuth();
  
  // Sample data - in a real app this would come from a database or API
  const [profile] = useState<Profile>({
    name: user?.displayName || "Jane Bloom",
    bio: "Digital gardener | Web developer | Cat enthusiast",
    avatar: user?.photoURL || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3",
  });

  const [links, setLinks] = useState<Link[]>([
    {
      id: "1",
      title: "My Personal Website",
      url: "https://example.com",
      description: "Check out my portfolio and recent projects",
      clicks: 0,
    },
    {
      id: "2",
      title: "Latest Blog Post",
      url: "https://example.com/blog",
      description: "Read my thoughts on modern web development",
      clicks: 0,
    },
    {
      id: "3",
      title: "Free Web Development Course",
      url: "https://example.com/course",
      description: "Learn to code with my step-by-step tutorial",
      clicks: 0,
    },
    {
      id: "4",
      title: "Join My Newsletter",
      url: "https://example.com/newsletter",
      description: "Weekly tips and tricks sent to your inbox",
      clicks: 0,
    },
  ]);

  const [socials] = useState<Social[]>([
    {
      id: "1",
      platform: "instagram",
      url: "https://instagram.com",
    },
    {
      id: "2",
      platform: "twitter",
      url: "https://twitter.com",
    },
    {
      id: "3",
      platform: "linkedin",
      url: "https://linkedin.com",
    },
    {
      id: "4",
      platform: "youtube",
      url: "https://youtube.com",
    },
  ]);

  const handleLinkClick = (id: string) => {
    setLinks(
      links.map((link) =>
        link.id === id ? { ...link, clicks: link.clicks + 1 } : link
      )
    );
  };

  return (
    <div className="min-h-screen px-4 py-8 md:py-12">
      <div className="max-w-md mx-auto">
        <LoginButton />
        <ProfileSection profile={profile} />
        
        <div className="my-8">
          {links.map((link) => (
            <LinkCard key={link.id} link={link} onClick={handleLinkClick} />
          ))}
        </div>
        
        <SocialLinks socials={socials} />
        
        <Footer />
      </div>
    </div>
  );
};

export default Index;
