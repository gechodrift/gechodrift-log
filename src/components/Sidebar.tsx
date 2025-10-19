import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-zinc-900 p-6 border-r border-zinc-800 min-h-screen">
            <h1 className="text-xl pb-4">gechodrift</h1>
            <nav className="flex flex-col gap-4 text-sm">
                <Link href="/" className="hover:underline">Home</Link>
                {/* <Link href="/devlog/oct-19-2025" className="hover:underline"></Link> */}
            </nav>
        </aside>
    );
}