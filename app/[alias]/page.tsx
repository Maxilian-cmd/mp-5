// app/[alias]/page.tsx
import { redirect } from "next/navigation";
import getCollection, { LINKS_COLLECTION } from "@/db";

export default async function AliasPage(
    { params }: { params: Promise<{ alias: string }> }
) {
    const { alias } = await params;

    const collection = await getCollection(LINKS_COLLECTION);
    const link = await collection.findOne({ alias });

    if (!link) {
        redirect("/");  // or a 404 page
    }

    redirect(link.url);
}