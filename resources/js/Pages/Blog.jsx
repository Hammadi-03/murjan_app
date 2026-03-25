import { Head, Link } from '@inertiajs/react';

export default function Blog({ auth }) {
    return (
        <>
            <Head title="Blog - Murjan AI" />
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

                {/* Blog Section */}
                <main className="relative z-10 px-6 py-20">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6">Latest from Murjan AI</h1>
                            <p className="text-xl text-gray-300">Insights, updates, and stories from the world of AI</p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                <div className="text-purple-400 text-sm mb-2">March 25, 2025</div>
                                <h3 className="text-xl font-bold mb-3">Introducing Murjan AI Platform</h3>
                                <p className="text-gray-300 mb-4">We're excited to launch our comprehensive AI platform with support for multiple models and advanced features.</p>
                                <Link href="#" className="text-purple-400 hover:text-purple-300 transition">
                                    Read more →
                                </Link>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                <div className="text-purple-400 text-sm mb-2">March 20, 2025</div>
                                <h3 className="text-xl font-bold mb-3">The Future of AI Conversations</h3>
                                <p className="text-gray-300 mb-4">Exploring how AI is changing the way we communicate and collaborate in the digital age.</p>
                                <Link href="#" className="text-purple-400 hover:text-purple-300 transition">
                                    Read more →
                                </Link>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                <div className="text-purple-400 text-sm mb-2">March 15, 2025</div>
                                <h3 className="text-xl font-bold mb-3">Building Better AI Models</h3>
                                <p className="text-gray-300 mb-4">Our approach to developing more accurate, helpful, and safe AI systems for everyone.</p>
                                <Link href="#" className="text-purple-400 hover:text-purple-300 transition">
                                    Read more →
                                </Link>
                            </div>
                        </div>

                        <div className="text-center mt-16">
                            <p className="text-gray-400">More articles coming soon. Stay tuned for updates!</p>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}