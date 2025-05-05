
import { Social } from "@/types";
import { Instagram, Twitter, Facebook, Linkedin, Youtube, Share } from "lucide-react";

interface SocialLinksProps {
  socials: Social[];
}

const SocialLinks = ({ socials }: SocialLinksProps) => {
  const getIcon = (platform: Social["platform"]) => {
    switch (platform) {
      case "instagram":
        return <Instagram size={20} />;
      case "twitter":
        return <Twitter size={20} />;
      case "facebook":
        return <Facebook size={20} />;
      case "linkedin":
        return <Linkedin size={20} />;
      case "youtube":
        return <Youtube size={20} />;
      default:
        return <Share size={20} />;
    }
  };

  return (
    <div className="flex justify-center space-x-4 my-8 animate-fade-in opacity-0" style={{ animationDelay: "0.8s" }}>
      {socials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
        >
          {getIcon(social.platform)}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
