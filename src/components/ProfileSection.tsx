
import { Profile } from "@/types";

interface ProfileSectionProps {
  profile: Profile;
}

const ProfileSection = ({ profile }: ProfileSectionProps) => {
  return (
    <div className="flex flex-col items-center animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg mb-4 animate-pulse-gentle">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">{profile.name}</h1>
      <p className="text-muted-foreground text-center max-w-md mb-6">{profile.bio}</p>
    </div>
  );
};

export default ProfileSection;
