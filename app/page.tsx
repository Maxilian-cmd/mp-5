import LinksDisplay from "@/components/LinkDisplay";

export default async function Home() {
    return (
        <div className="flex flex-col items-center bg-blue-700 p-4">
            <LinksDisplay />
        </div>
    );
}