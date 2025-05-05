
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Link, Profile, Social } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Save, Share, Trash } from "lucide-react";
import LoginButton from "@/components/LoginButton";
import DashboardHeader from "@/components/DashboardHeader";
import ProfilePreview from "@/components/ProfilePreview";

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [profile, setProfile] = useState<Profile>({
    name: "",
    bio: "",
    avatar: "",
  });
  
  const [links, setLinks] = useState<Link[]>([]);
  const [socials, setSocials] = useState<Social[]>([]);
  
  // New link form state
  const [newLink, setNewLink] = useState({
    title: "",
    url: "",
    description: "",
  });
  
  // New social form state
  const [newSocial, setNewSocial] = useState({
    platform: "instagram" as Social["platform"],
    url: "",
  });

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;
      
      try {
        setLoading(true);
        const userDocRef = doc(db, "users", user.uid);
        const userDoc = await getDoc(userDocRef);
        
        if (userDoc.exists()) {
          const userData = userDoc.data();
          setProfile(userData.profile || {
            name: user.displayName || "",
            bio: "",
            avatar: user.photoURL || "",
          });
          setLinks(userData.links || []);
          setSocials(userData.socials || []);
        } else {
          // Initialize with user data from Google
          setProfile({
            name: user.displayName || "",
            bio: "",
            avatar: user.photoURL || "",
          });
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        toast.error("Failed to load your profile data");
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, [user]);

  const saveUserData = async () => {
    if (!user) return;
    
    try {
      setSaving(true);
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, {
        profile,
        links,
        socials,
        updatedAt: new Date(),
      }, { merge: true });
      
      toast.success("Your profile has been saved!");
    } catch (error) {
      console.error("Error saving user data:", error);
      toast.error("Failed to save your profile");
    } finally {
      setSaving(false);
    }
  };

  const addLink = () => {
    if (!newLink.title || !newLink.url) {
      toast.error("Please provide both title and URL");
      return;
    }
    
    const newLinkItem: Link = {
      id: Date.now().toString(),
      title: newLink.title,
      url: newLink.url.startsWith("http") ? newLink.url : `https://${newLink.url}`,
      description: newLink.description,
      clicks: 0,
    };
    
    setLinks([...links, newLinkItem]);
    setNewLink({ title: "", url: "", description: "" });
    toast.success("Link added successfully!");
  };

  const removeLink = (id: string) => {
    setLinks(links.filter(link => link.id !== id));
    toast.success("Link removed!");
  };

  const addSocial = () => {
    if (!newSocial.url) {
      toast.error("Please provide a URL for your social media");
      return;
    }
    
    const newSocialItem: Social = {
      id: Date.now().toString(),
      platform: newSocial.platform,
      url: newSocial.url.startsWith("http") ? newSocial.url : `https://${newSocial.url}`,
    };
    
    setSocials([...socials, newSocialItem]);
    setNewSocial({ platform: "instagram", url: "" });
    toast.success("Social media added successfully!");
  };

  const removeSocial = (id: string) => {
    setSocials(socials.filter(social => social.id !== id));
    toast.success("Social media removed!");
  };

  const handleShareLink = () => {
    if (!user) return;
    
    const profileUrl = `${window.location.origin}/profile/${user.uid}`;
    navigator.clipboard.writeText(profileUrl);
    toast.success("Profile link copied to clipboard!");
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader onShare={handleShareLink} />
      
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input 
                      id="name" 
                      value={profile.name} 
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      placeholder="Your display name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea 
                      id="bio" 
                      value={profile.bio} 
                      onChange={(e) => setProfile({...profile, bio: e.target.value})}
                      placeholder="A brief description about yourself or your work"
                      className="resize-none h-24"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your Links</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {links.map((link) => (
                    <div key={link.id} className="flex items-start gap-2 p-3 rounded-md border">
                      <div className="flex-1">
                        <h3 className="font-medium">{link.title}</h3>
                        <p className="text-sm text-muted-foreground break-all">{link.url}</p>
                        {link.description && (
                          <p className="text-sm mt-1">{link.description}</p>
                        )}
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => removeLink(link.id)}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}

                  <div className="border rounded-md p-4 space-y-4">
                    <h3 className="font-medium">Add New Link</h3>
                    <div className="space-y-2">
                      <Label htmlFor="linkTitle">Title</Label>
                      <Input 
                        id="linkTitle" 
                        value={newLink.title} 
                        onChange={(e) => setNewLink({...newLink, title: e.target.value})}
                        placeholder="Link title"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="linkUrl">URL</Label>
                      <Input 
                        id="linkUrl" 
                        value={newLink.url} 
                        onChange={(e) => setNewLink({...newLink, url: e.target.value})}
                        placeholder="https://example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="linkDescription">Description (optional)</Label>
                      <Input 
                        id="linkDescription" 
                        value={newLink.description} 
                        onChange={(e) => setNewLink({...newLink, description: e.target.value})}
                        placeholder="Brief description"
                      />
                    </div>
                    <Button onClick={addLink} className="w-full">
                      <Plus className="mr-2 h-4 w-4" /> Add Link
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Social Media</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {socials.map((social) => (
                    <div key={social.id} className="flex items-center gap-2 p-3 rounded-md border">
                      <div className="flex-1">
                        <h3 className="font-medium capitalize">{social.platform}</h3>
                        <p className="text-sm text-muted-foreground break-all">{social.url}</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => removeSocial(social.id)}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}

                  <div className="border rounded-md p-4 space-y-4">
                    <h3 className="font-medium">Add Social Media</h3>
                    <div className="space-y-2">
                      <Label htmlFor="socialPlatform">Platform</Label>
                      <select
                        id="socialPlatform"
                        value={newSocial.platform}
                        onChange={(e) => setNewSocial({...newSocial, platform: e.target.value as Social["platform"]})}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      >
                        <option value="instagram">Instagram</option>
                        <option value="twitter">Twitter</option>
                        <option value="facebook">Facebook</option>
                        <option value="linkedin">LinkedIn</option>
                        <option value="youtube">YouTube</option>
                        <option value="github">GitHub</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="socialUrl">URL</Label>
                      <Input 
                        id="socialUrl" 
                        value={newSocial.url} 
                        onChange={(e) => setNewSocial({...newSocial, url: e.target.value})}
                        placeholder="https://instagram.com/yourusername"
                      />
                    </div>
                    <Button onClick={addSocial} className="w-full">
                      <Plus className="mr-2 h-4 w-4" /> Add Social Media
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={saveUserData} disabled={saving} className="min-w-[120px]">
                {saving ? "Saving..." : (
                  <>
                    <Save className="mr-2 h-4 w-4" /> Save Profile
                  </>
                )}
              </Button>
            </div>
          </div>
          
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              <Card>
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex items-center gap-2"
                    onClick={handleShareLink}
                  >
                    <Share className="h-4 w-4" /> Share
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg p-4 bg-background max-h-[600px] overflow-y-auto">
                    <ProfilePreview profile={profile} links={links} socials={socials} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
