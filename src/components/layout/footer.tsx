export function Footer() {
  return (
    <footer className="bg-accent py-6 mt-auto">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} FlashGenius. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
