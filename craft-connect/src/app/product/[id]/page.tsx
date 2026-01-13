import { PRODUCTS, REVIEWS } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import ProductView from "@/components/product-view";

// Required for static export
export async function generateStaticParams() {
    return PRODUCTS.map((product) => ({
        id: product.id,
    }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        notFound();
    }

    return <ProductView product={product} reviews={REVIEWS} />;
}
