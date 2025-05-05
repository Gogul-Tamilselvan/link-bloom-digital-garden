
import { Link, Profile, Social } from "@/types";
import ProfileSection from "@/components/ProfileSection";
import LinkCard from "@/components/LinkCard";
import SocialLinks from "@/components/SocialLinks";

interface ProfilePreviewProps {
  profile: Profile;
  links: Link[];
  socials: Social[];
}

const ProfilePreview = ({ profile, links, socials }: ProfilePreviewProps) => {
  const previewLinks = links.map(link => ({
    ...link,
    // Create dummy onClick handler that doesn't do anything
    onClick: () => {}
  }));

  return (
    <div className="flex flex-col items-center">
      <ProfileSection profile={profile} />
      
      <div className="w-full my-4 space-y-2">
        {links.length > 0 ? (
          links.map((link) => (
            <LinkCard key={link.id} link={link} onClick={() => {}} preview />
          ))
        ) : (
          <div className="text-center py-4 text-sm text-muted-foreground">
            No links added yet
          </div>
        )}
      </div>
      
      {socials.length > 0 ? (
        <SocialLinks socials={socials} />
      ) : (
        <div className="text-center py-4 text-sm text-muted-foreground">
          No social media added yet
        </div>
      )}
    </div>
  );
};

export default ProfilePreview;
