import { Head, Link } from '@inertiajs/react';

export default function Docs({ auth }) {
    return (
        <>
            <Head title="Documentation - Murjan AI" />
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
                {/* Header */}
                <header className="relative z-10 px-6 py-4">
                    <div className="max-w-7xl mx-auto flex justify-between items-center">
                        <Link href="/" className="text-2xl font-bold">Murjan AI</Link>
                        <nav className="hidden md:flex space-x-8">
                            <Link href="/pricing" className="hover:text-purple-300 transition">Pricing</Link>
                            <Link href="/support" className="hover:text-purple-300 transition">Support</Link>
                            <Link href="/docs" className="hover:text-purple-300 transition">Docs</Link>
                            <Link href="/blog" className="hover:text-purple-300 transition">Blog</Link>
                        </nav>
                        <div>
                            {auth.user ? (
                                <Link href="/app" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition">
                                    Go to App
                                </Link>
                            ) : (
                                <Link href="/login" className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition">
                                    Sign In
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                {/* Docs Section */}
                <main className="relative z-10 px-6 py-20">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6">Documentation</h1>
                            <p className="text-xl text-gray-300">Everything you need to know about using Murjan AI</p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 mb-8">
                            <h2 className="text-2xl font-bold mb-4">Getting Started</h2>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">1. Create an Account</h3>
                                    <p className="text-gray-300">Sign up for a free account to access the Murjan AI platform.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">2. Choose Your Model</h3>
                                    <p className="text-gray-300">Select from our available AI models including Gemini, OpenRouter, and more.</p>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-2">3. Start Chatting</h3>
                                    <p className="text-gray-300">Begin your conversation and explore the capabilities of AI.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 mb-8">
                            <h2 className="text-2xl font-bold mb-4">API Reference</h2>
                            <p className="text-gray-300 mb-4">Integrate Murjan AI into your applications with our REST API.</p>
                            <div className="bg-slate-800 p-4 rounded-lg font-mono text-sm">
                                <p>POST /api/chat</p>
                                <p className="text-gray-400 mt-2">{"{"}</p>
                                <p className="text-gray-400 ml-4">"messages": [...],</p>
                                <p className="text-gray-400 ml-4">"modelId": "gemini-3-flash-preview"</p>
                                <p className="text-gray-400">{"}"}</p>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                            <h2 className="text-2xl font-bold mb-4">Advanced Features</h2>
                            <ul className="space-y-2 text-gray-300">
                                <li>• File attachments and image analysis</li>
                                <li>• Multi-model conversations</li>
                                <li>• Custom prompts and templates</li>
                                <li>• Export and sharing options</li>
                            </ul>
                        </div>

                        <div className="text-center mt-16">
                            <p className="text-gray-400">Documentation is continuously updated. Check back for new guides and tutorials.</p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}