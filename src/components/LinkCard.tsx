
import { Link as LinkType } from "@/types";
import { Link, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface LinkCardProps {
  link: LinkType;
  onClick: (id: string) => void;
  preview?: boolean;
}

const LinkCard = ({ link, onClick, preview = false }: LinkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const handleClick = (e: React.MouseEvent) => {
    if (!preview) {
      onClick(link.id);
    }
  };
  
  const copyToClipboard = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(link.url).then(() => {
      toast("Link copied!", {
        description: "The link has been copied to your clipboard.",
      });
    });
  };

  return (
    <a
      href={preview ? undefined : link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`block w-full animate-fade-in opacity-0 ${preview ? 'pointer-events-none' : ''}`}
      style={{ animationDelay: `${0.2 + parseInt(link.id) * 0.1}s` }}
    >
      <div className="glass-card link-card rounded-xl p-4 mb-3 relative group">
        <div className="flex items-center">
          <div className="mr-3 text-primary">
            <Link size={20} />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-lg">{link.title}</h2>
            {link.description && (
              <p className="text-muted-foreground text-sm">{link.description}</p>
            )}
          </div>
          {!preview && (
            <div 
              className={`opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer`}
              onClick={copyToClipboard}
            >
              <Copy size={16} className="text-muted-foreground hover:text-primary" />
            </div>
          )}
        </div>
        <div className="text-xs text-muted-foreground mt-2 text-right">
          {link.clicks} {link.clicks === 1 ? 'click' : 'clicks'}
        </div>
      </div>
    </a>
  );
};

export default LinkCard;
