function Footer() {
  return (
    <footer className="border-t border-card-border bg-card/30 px-4 py-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Natan Getachew.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Built with React & Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
