
import { Link as LinkType } from "@/types";
import { Link, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

interface LinkCardProps {
  link: LinkType;
  onClick: (id: string) => void;
}

const LinkCard = ({ link, onClick }: LinkCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const handleClick = (e: React.MouseEvent) => {
    onClick(link.id);
  };
  
  const copyToClipboard = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(link.url).then(() => {
      toast({
        title: "Link copied!",
        description: "The link has been copied to your clipboard.",
        duration: 3000,
      });
    });
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="block w-full animate-fade-in opacity-0"
      style={{ animationDelay: `${0.2 + parseInt(link.id) * 0.1}s` }}
    >
      <div className="glass-card link-card rounded-xl p-4 mb-4 relative group">
        <div className="flex items-center">
          <div className="mr-3 text-bloom-purple">
            <Link size={20} />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-lg">{link.title}</h2>
            {link.description && (
              <p className="text-gray-600 text-sm">{link.description}</p>
            )}
          </div>
          <div 
            className={`opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer`}
            onClick={copyToClipboard}
          >
            <Copy size={16} className="text-gray-400 hover:text-bloom-purple" />
          </div>
        </div>
        <div className="text-xs text-gray-400 mt-2 text-right">
          {link.clicks} {link.clicks === 1 ? 'click' : 'clicks'}
        </div>
      </div>
    </a>
  );
};

export default LinkCard;
