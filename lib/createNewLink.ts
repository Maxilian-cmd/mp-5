"use server";
import getCollection, { LINKS_COLLECTION } from "@/db";
import { LinkProps } from "@/types/LinkProps";

export default async function createNewLink(
    url: string,
    alias: string,
): Promise<LinkProps> {
    console.log("creating new link");

    const link = {
        url: url,
        alias: alias,
    };
    const linksCollection = await getCollection(LINKS_COLLECTION);
    const res = await linksCollection.insertOne({ ...link });

    if (!res.acknowledged) {
        throw new Error("DB insert failed");
    }

    return {
        ...link,
        id: res.insertedId.toHexString(),
    };
}