"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { TopBar } from "@/components/top-bar";
import { BottomNav } from "@/components/bottom-nav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, MapPin, ArrowRight, Loader2 } from "lucide-react";

export default function Home() {
  const supabase = createClient();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentProducts = async () => {
      console.log("Fetching home products...");
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .limit(4)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Home page fetch error:", error);
      } else {
        console.log("Home page products:", data);
        setProducts(data || []);
      }
      setLoading(false);
    };

    fetchRecentProducts();
  }, []);

  return (
    <div className="flex-1 flex flex-col pb-32 min-h-screen bg-background">
      <TopBar />

      <main className="flex-1 w-full max-w-md mx-auto px-4 py-6 space-y-8 pb-24">
        {/* Hero Section */}
        <section className="space-y-4 text-center py-8">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-foreground">
            Handmade with <span className="text-primary">Love</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover authentic, locally made products from homemakers near you.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/browse" className="bg-primary text-primary-foreground h-11 px-8 rounded-xl flex items-center justify-center font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors">
              Start Shopping
            </Link>
          </div>
        </section>

        {/* Categories Preview */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Categories</h2>
            <Link href="/browse" className="text-sm text-primary font-medium">View all</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {['Decor', 'Food', 'Textiles', 'Art'].map((cat) => (
              <Link href={`/browse?category=${cat}`} key={cat}>
                <div className="aspect-square rounded-2xl bg-card border shadow-sm flex items-center justify-center text-lg font-medium text-card-foreground hover:border-primary hover:text-primary transition-all cursor-pointer group">
                  <span className="group-hover:scale-110 transition-transform">{cat}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Products */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">New Arrivals</h2>
            <Link href="/browse" className="text-sm text-primary font-medium flex items-center">
              See more <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4">
              {[1, 2].map(i => (
                <div key={i} className="aspect-[4/5] bg-muted/50 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8 bg-muted/30 rounded-xl">
              <p className="text-muted-foreground text-sm">No products listed yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {products.map(product => (
                <Link href={`/product/${product.id}`} key={product.id} className="block group">
                  <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                    <div className="aspect-[4/5] bg-muted relative overflow-hidden">
                      {product.images && product.images[0] ? (
                        <img src={product.images[0]} alt={product.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-secondary/10">
                          Img
                        </div>
                      )}
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary">{product.title}</h3>
                      <p className="text-xs text-muted-foreground font-bold mt-1">₹{product.price}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
