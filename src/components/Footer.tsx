
const Footer = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="mt-10 pb-6 text-center text-sm text-muted-foreground animate-fade-in opacity-0" style={{ animationDelay: "1s" }}>
      <p>© {year} LinkBloom. All links bloom here.</p>
    </footer>
  );
};

export default Footer;
