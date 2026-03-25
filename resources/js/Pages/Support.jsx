import { Head, Link } from '@inertiajs/react';

export default function Support({ auth }) {
    return (
        <>
            <Head title="Support - Murjan AI" />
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

                {/* Support Section */}
                <main className="relative z-10 px-6 py-20">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-16">
                            <h1 className="text-4xl md:text-6xl font-bold mb-6">How can we help?</h1>
                            <p className="text-xl text-gray-300">Get the support you need to make the most of Murjan AI</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mb-16">
                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                                <h3 className="text-2xl font-bold mb-4">Documentation</h3>
                                <p className="text-gray-300 mb-6">Find answers in our comprehensive documentation and guides.</p>
                                <Link href="/docs" className="text-purple-400 hover:text-purple-300 transition">
                                    View Docs →
                                </Link>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                                <h3 className="text-2xl font-bold mb-4">Community</h3>
                                <p className="text-gray-300 mb-6">Join our community forum to connect with other users and share knowledge.</p>
                                <a href="#" className="text-purple-400 hover:text-purple-300 transition">
                                    Join Community →
                                </a>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                                <h3 className="text-2xl font-bold mb-4">Contact Support</h3>
                                <p className="text-gray-300 mb-6">Need direct help? Our support team is here for you.</p>
                                <a href="mailto:support@murjan.ai" className="text-purple-400 hover:text-purple-300 transition">
                                    Email Support →
                                </a>
                            </div>

                            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
                                <h3 className="text-2xl font-bold mb-4">Status</h3>
                                <p className="text-gray-300 mb-6">Check the current status of our services and systems.</p>
                                <a href="#" className="text-purple-400 hover:text-purple-300 transition">
                                    View Status →
                                </a>
                            </div>
                        </div>

                        <div className="text-center">
                            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
                            <div className="space-y-6 text-left">
                                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                    <h4 className="text-lg font-semibold mb-2">How do I get started with Murjan AI?</h4>
                                    <p className="text-gray-300">Simply sign up for a free account and start chatting with our AI models immediately.</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                    <h4 className="text-lg font-semibold mb-2">What AI models are available?</h4>
                                    <p className="text-gray-300">We support Gemini, OpenRouter, Ollama, and WebLLM models, giving you access to a wide range of AI capabilities.</p>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
                                    <h4 className="text-lg font-semibold mb-2">Is my data secure?</h4>
                                    <p className="text-gray-300">Yes, we use enterprise-grade encryption and never share your personal data or conversations.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}