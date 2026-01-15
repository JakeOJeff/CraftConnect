"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function DebugPage() {
    const [logs, setLogs] = useState<string[]>([]);
    const supabase = createClient();

    const addLog = (msg: string) => setLogs(prev => [...prev, `${new Date().toISOString().split('T')[1]} - ${msg}`]);

    useEffect(() => {
        const runChecks = async () => {
            addLog("Starting debug checks...");

            // Check 1: User Auth
            const { data: { user } } = await supabase.auth.getUser();
            addLog(`User: ${user ? user.id : 'Not User'}`);

            // Check 2: Products Fetch
            addLog("Fetching products table...");
            const { data: products, error: prodError } = await supabase.from('products').select('*');

            if (prodError) {
                addLog(`ERROR fetching products: ${prodError.message} (${prodError.code})`);
            } else {
                addLog(`Success! Found ${products?.length} products.`);
                if (products && products.length > 0) {
                    addLog(`Sample product: ${products[0].title} (Owner: ${products[0].seller_id})`);
                }
            }

            // Check 3: Storage Bucket
            addLog("Checking storage bucket 'product-images'...");
            const { data: bucketData, error: bucketError } = await supabase.storage.getBucket('product-images');
            if (bucketError) {
                addLog(`ERROR fetching bucket: ${bucketError.message}`);
            } else {
                addLog(`Bucket found: ${JSON.stringify(bucketData)}`);
            }
        };

        runChecks();
    }, []);

    return (
        <div className="p-10 font-mono text-sm">
            <h1 className="text-xl font-bold mb-4">Debug Report</h1>
            <div className="bg-slate-100 p-4 rounded min-h-[50vh] whitespace-pre-wrap">
                {logs.map((log, i) => (
                    <div key={i} className="border-b border-gray-200 py-1">{log}</div>
                ))}
            </div>
        </div>
    );
}
