import Link from "next/link";
import { ShoppingBag, Search, User } from "lucide-react";

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4 max-w-md mx-auto w-full">
          <div className="flex items-center gap-2 font-bold text-xl text-primary">
            {/* Logo would go here */}
            <span>CraftConnect</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-muted/50">
              <Search className="h-5 w-5 text-foreground" />
            </button>
            <Link href="/login" className="p-2 rounded-full hover:bg-muted/50">
              <User className="h-5 w-5 text-foreground" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6 space-y-8">
        <section className="space-y-4 text-center py-8">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-foreground">
            Handmade with <span className="text-primary">Love</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover authentic, locally made products from homemakers near you.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/browse" className="bg-primary text-primary-foreground h-11 px-8 rounded-xl flex items-center justify-center font-medium shadow-lg shadow-primary/20">
              Start Shopping
            </Link>
            <Link href="/sell" className="bg-secondary text-secondary-foreground h-11 px-8 rounded-xl flex items-center justify-center font-medium">
              Sell Items
            </Link>
          </div>
        </section>

        {/* Categories Preview */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Categories</h2>
            <Link href="/categories" className="text-sm text-primary font-medium">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['Decor', 'Food', 'Textiles', 'Art'].map((cat) => (
              <div key={cat} className="aspect-square rounded-2xl bg-card border shadow-sm flex items-center justify-center text-lg font-medium text-card-foreground hover:border-primary transition-colors">
                {cat}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Nav (Mobile) */}
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-background h-16 px-6 flex items-center justify-around z-50">
        <Link href="/" className="flex flex-col items-center gap-1 text-primary">
          <ShoppingBag className="h-6 w-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        {/* Placeholder for other nav items */}
      </nav>
    </div>
  );
}
