import { Head, Link } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeroHeader } from '@/Components/ui/hero-section';
import { Button } from '@/Components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/Components/ui/card';
import { Badge } from '@/Components/ui/badge';
import { Separator } from '@/Components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/Components/ui/avatar';
import { Progress } from '@/Components/ui/progress';

export default function Welcome({ auth }) {
    const { scrollYProgress } = useScroll();
    const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

    const fadeInUp = {
        initial: { opacity: 0, y: 60 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6 }
    };

    const staggerContainer = {
        initial: {},
        whileInView: {},
        viewport: { once: true },
        transition: { staggerChildren: 0.2 }
    };

    return (
        <>
            <Head title='Murjan AI - Advanced AI Platform' />
            <HeroHeader />
            <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden'>
                {/* Hero Section */}
                <motion.section
                    className="relative pt-32 pb-20 overflow-hidden"
                    style={{ y: backgroundY }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
                    <motion.div
                        className="relative max-w-7xl mx-auto px-6 text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.h1
                            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            Murjan AI
                        </motion.h1>
                        <motion.p
                            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            Advanced AI Platform for Modern Development
                        </motion.p>
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            {auth.user ? (
                                <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-4">
                                    <Link href='/app'>Start Chatting</Link>
                                </Button>
                            ) : (
                                <>
                                    <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-4">
                                        <Link href='/register'>Get Started Free</Link>
                                    </Button>
                                    <Button asChild variant="outline" size="lg" className="border-purple-600 hover:bg-purple-600 text-lg px-8 py-4">
                                        <Link href='/login'>Sign In</Link>
                                    </Button>
                                </>
                            )}
                        </motion.div>
                    </motion.div>
                </motion.section>

                {/* Pull Request to Grocery List Section */}
                <motion.section
                    className="py-20 bg-gradient-to-r from-blue-900/50 to-purple-900/50"
                    {...fadeInUp}
                >
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <motion.h2
                            className="text-4xl md:text-6xl font-bold mb-6 text-white"
                            {...fadeInUp}
                        >
                            Pull request to grocery list — we've got you covered.
                        </motion.h2>
                        <motion.p
                            className="text-xl text-gray-300 mb-8"
                            {...fadeInUp}
                        >
                            Seamlessly integrate AI into your workflow with our simple API.
                        </motion.p>
                    </div>
                </motion.section>

                {/* KiloClaw Section */}
                <motion.section
                    className="py-20"
                    {...staggerContainer}
                >
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <motion.div {...fadeInUp}>
                                <motion.h2
                                    className="text-4xl md:text-5xl font-bold mb-6 text-white"
                                    {...fadeInUp}
                                >
                                    KiloClaw
                                </motion.h2>
                                <motion.p
                                    className="text-xl text-gray-300 mb-4"
                                    {...fadeInUp}
                                >
                                    Hosted OpenClaw in 2 clicks
                                </motion.p>
                                <motion.p
                                    className="text-lg text-gray-400 mb-6"
                                    {...fadeInUp}
                                >
                                    Natively connected to 500+ models
                                </motion.p>
                                <motion.div
                                    className="text-6xl mb-6"
                                    {...fadeInUp}
                                >
                                    🦞
                                </motion.div>
                                <motion.h3
                                    className="text-2xl font-semibold mb-4 text-white"
                                    {...fadeInUp}
                                >
                                    Your personal 24/7 OpenClaw agent
                                </motion.h3>
                                <motion.p
                                    className="text-gray-300 mb-6"
                                    {...fadeInUp}
                                >
                                    Automate any workflow with your own AI agent that runs around the clock. Connect to 500+ models and build custom ClawBytes for repetitive tasks.
                                </motion.p>
                                <motion.ul
                                    className="text-gray-300 mb-8 space-y-2"
                                    {...fadeInUp}
                                >
                                    <li>• Runs 24/7 in the background</li>
                                    <li>• Manage tasks via Slack or web</li>
                                    <li>• Automated ClawBytes workflows</li>
                                    <li>• Enterprise-grade security</li>
                                </motion.ul>
                                <motion.div
                                    className="flex gap-4"
                                    {...fadeInUp}
                                >
                                    <Button className="bg-purple-600 hover:bg-purple-700">Try KiloClaw</Button>
                                    <Button variant="outline" className="border-purple-600 hover:bg-purple-600">Learn More</Button>
                                </motion.div>
                            </motion.div>
                            <motion.div
                                className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-8 rounded-2xl border border-white/10"
                                {...fadeInUp}
                            >
                                <div className="text-center">
                                    <motion.div
                                        className="w-32 h-32 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center"
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <span className="text-4xl">🤖</span>
                                    </motion.div>
                                    <h3 className="text-xl font-semibold mb-2">Personal AI Agent</h3>
                                    <p className="text-gray-400">Always ready to help</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>

                {/* Kilo Code Section */}
                <motion.section
                    className="py-20 bg-gradient-to-r from-slate-800/50 to-slate-900/50"
                    {...staggerContainer}
                >
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <motion.div
                                className="bg-gradient-to-br from-green-500/20 to-blue-500/20 p-8 rounded-2xl border border-white/10"
                                {...fadeInUp}
                            >
                                <div className="text-center">
                                    <motion.div
                                        className="w-32 h-32 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center"
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        <span className="text-4xl">💻</span>
                                    </motion.div>
                                    <h3 className="text-xl font-semibold mb-2">AI Coding Agent</h3>
                                    <p className="text-gray-400">Code smarter with AI</p>
                                </div>
                            </motion.div>
                            <motion.div {...fadeInUp}>
                                <motion.h2
                                    className="text-4xl md:text-5xl font-bold mb-6 text-white"
                                    {...fadeInUp}
                                >
                                    Kilo Code
                                </motion.h2>
                                <motion.p
                                    className="text-xl text-gray-300 mb-4"
                                    {...fadeInUp}
                                >
                                    End-to-End AI coding
                                </motion.p>
                                <motion.p
                                    className="text-lg text-gray-400 mb-6"
                                    {...fadeInUp}
                                >
                                    Code with any model in VS Code, CLI, Cloud agents
                                </motion.p>
                                <motion.div
                                    className="text-6xl mb-6"
                                    {...fadeInUp}
                                >
                                    ⚡
                                </motion.div>
                                <motion.h3
                                    className="text-2xl font-semibold mb-4 text-white"
                                    {...fadeInUp}
                                >
                                    Open source coding agent
                                </motion.h3>
                                <motion.p
                                    className="text-gray-300 mb-6"
                                    {...fadeInUp}
                                >
                                    The most popular open source AI coding agent. Code smarter with AI that understands your codebase and works the way you do.
                                </motion.p>
                                <motion.ul
                                    className="text-gray-300 mb-8 space-y-2"
                                    {...fadeInUp}
                                >
                                    <li>• VS Code, JetBrains, and CLI</li>
                                    <li>• 6 agent modes for every workflow</li>
                                    <li>• Cloud agents and code review</li>
                                    <li>• Open source, Apache-2.0 license</li>
                                </motion.ul>
                                <motion.div
                                    className="flex gap-4"
                                    {...fadeInUp}
                                >
                                    <Button className="bg-green-600 hover:bg-green-700">Start Coding</Button>
                                    <Button variant="outline" className="border-green-600 hover:bg-green-600">All Features</Button>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>

                {/* Stats Section */}
                <motion.section
                    className="py-20"
                    {...staggerContainer}
                >
                    <div className="max-w-7xl mx-auto px-6 text-center">
                        <motion.h2
                            className="text-3xl font-bold mb-12 text-white"
                            {...fadeInUp}
                        >
                            Trusted by developers at the world's most innovative companies
                        </motion.h2>
                        <motion.div
                            className="grid md:grid-cols-3 gap-8"
                            {...staggerContainer}
                        >
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-8 text-center">
                                        <div className="text-4xl font-bold text-purple-400 mb-2">#1</div>
                                        <div className="text-lg text-gray-300">Open Source Product of the Month</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-8 text-center">
                                        <div className="text-4xl font-bold text-blue-400 mb-2">1.5M+</div>
                                        <div className="text-lg text-gray-300">Kilo Coders</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-8 text-center">
                                        <div className="text-4xl font-bold text-green-400 mb-2">25T+</div>
                                        <div className="text-lg text-gray-300">tokens processed</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Personal AI Agent Section */}
                <motion.section
                    className="py-20 bg-gradient-to-r from-purple-900/50 to-blue-900/50"
                    {...staggerContainer}
                >
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-12"
                            {...fadeInUp}
                        >
                            <motion.h2
                                className="text-4xl md:text-5xl font-bold mb-6 text-white"
                                {...fadeInUp}
                            >
                                Your personal AI agent
                            </motion.h2>
                            <motion.h3
                                className="text-2xl font-semibold mb-4 text-purple-200"
                                {...fadeInUp}
                            >
                                Meet Kilo Claw
                            </motion.h3>
                            <motion.p
                                className="text-xl text-gray-300 max-w-3xl mx-auto"
                                {...fadeInUp}
                            >
                                A hosted AI agent that runs 24/7 — reading email, managing your calendar, and taking action on your behalf.
                            </motion.p>
                        </motion.div>
                        <motion.div
                            className="grid md:grid-cols-3 gap-8"
                            {...staggerContainer}
                        >
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-6 text-center">
                                        <div className="text-3xl mb-4">⚡</div>
                                        <CardTitle className="text-lg mb-2">One-click deploy</CardTitle>
                                        <CardDescription>Skip Docker, servers, and config files. Your personal AI agent is provisioned and ready in seconds.</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-6 text-center">
                                        <div className="text-3xl mb-4">💬</div>
                                        <CardTitle className="text-lg mb-2">Chat where you are</CardTitle>
                                        <CardDescription>Connect via Telegram, Discord, or Slack. Your agent takes real actions — email, calendar, web browsing — not just chat.</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.05, y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-6 text-center">
                                        <div className="text-3xl mb-4">🔒</div>
                                        <CardTitle className="text-lg mb-2">Fully managed</CardTitle>
                                        <CardDescription>We handle infrastructure, security, and updates. Powered by Kilo Gateway with access to 500+ AI models.</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Agent Modes Section */}
                <motion.section
                    className="py-20"
                    {...staggerContainer}
                >
                    <div className="max-w-7xl mx-auto px-6">
                        <motion.div
                            className="text-center mb-12"
                            {...fadeInUp}
                        >
                            <motion.h2
                                className="text-4xl font-bold mb-4 text-white"
                                {...fadeInUp}
                            >
                                Built for agentic engineering
                            </motion.h2>
                            <motion.p
                                className="text-xl text-gray-300"
                                {...fadeInUp}
                            >
                                Multiple modes, one agent
                            </motion.p>
                        </motion.div>
                        <motion.p
                            className="text-center text-gray-300 mb-12 max-w-3xl mx-auto"
                            {...fadeInUp}
                        >
                            Kilo Code ships with specialized agent modes so you can switch contexts without switching tools.
                        </motion.p>
                        <motion.div
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                            {...staggerContainer}
                        >
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.02, y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-6">
                                        <CardTitle className="text-lg mb-2">Code Mode</CardTitle>
                                        <CardDescription>Write, refactor, and ship production-ready code with an AI agent that understands your entire codebase.</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.02, y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-6">
                                        <CardTitle className="text-lg mb-2">Architect Mode</CardTitle>
                                        <CardDescription>Plan complex features and get structured guidance before writing a single line of code.</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                            <motion.div {...fadeInUp} whileHover={{ scale: 1.02, y: -3 }} transition={{ type: "spring", stiffness: 300 }}>
                                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                    <CardContent className="p-6">
                                        <CardTitle className="text-lg mb-2">Debug Mode</CardTitle>
                                        <CardDescription>Identify and fix bugs fast with an agent that reads errors, traces issues, and suggests fixes.</CardDescription>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        </motion.div>
                        <motion.div
                            className="flex justify-center mt-8 space-x-4"
                            {...fadeInUp}
                        >
                            <Button className="bg-blue-600 hover:bg-blue-700" size="sm">Ask</Button>
                            <Button className="bg-purple-600 hover:bg-purple-700" size="sm">Architect</Button>
                            <Button className="bg-green-600 hover:bg-green-700" size="sm">Code</Button>
                            <Button className="bg-red-600 hover:bg-red-700" size="sm">Debug</Button>
                            <Button className="bg-gray-600 hover:bg-gray-700" size="sm">Custom</Button>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Use Kilo Everywhere Section */}
                <section className="py-20 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-4xl font-bold text-center mb-12 text-white">Use Kilo Everywhere</h2>
                        <p className="text-center text-gray-300 mb-12">Kilo works where you work. Build alone or with your team.</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl mb-2">🦞</div>
                                    <div className="text-sm font-semibold text-white">KiloClaw</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl mb-2">💻</div>
                                    <div className="text-sm font-semibold text-white">VS Code</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl mb-2">🧠</div>
                                    <div className="text-sm font-semibold text-white">JetBrains</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl mb-2">⚡</div>
                                    <div className="text-sm font-semibold text-white">CLI</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl mb-2">☁️</div>
                                    <div className="text-sm font-semibold text-white">Cloud Agents</div>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl mb-2">🔧</div>
                                    <div className="text-sm font-semibold text-white">App Builder</div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Recent Posts Section */}
                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-6">
                        <h2 className="text-3xl font-bold text-center mb-12 text-white">Recent posts</h2>
                        <p className="text-center text-gray-300 mb-8">Read the latest news and updates from the Kilo Code team.</p>
                        <div className="grid md:grid-cols-3 gap-8">
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-3">While Your AI Adoption Committee Is Meeting, Your Developers Have Already Decided</CardTitle>
                                    <CardDescription className="mb-4">The choice isn't "AI agents vs. no AI agents." It's "AI agents you know about vs. AI agents you don't."</CardDescription>
                                    <Button variant="link" className="text-purple-400 hover:text-purple-300 p-0">Read more →</Button>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-3">PinchBench v2: Call for Contributors to the Leading OpenClaw Benchmark</CardTitle>
                                    <CardDescription className="mb-4">Help us make PinchBench even better</CardDescription>
                                    <Button variant="link" className="text-purple-400 hover:text-purple-300 p-0">Read more →</Button>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-3">We Tested MiniMax M2.7 Against Claude Opus 4.6</CardTitle>
                                    <CardDescription className="mb-4">MiniMax M2.7 launched on March 18 scoring 56.22% on SWE-Pro, close to Claude Opus 4.6.</CardDescription>
                                    <Button variant="link" className="text-purple-400 hover:text-purple-300 p-0">Read more →</Button>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="text-center mt-8">
                            <Button className="bg-purple-600 hover:bg-purple-700">All posts</Button>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="py-20 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
                    <div className="max-w-4xl mx-auto px-6">
                        <h2 className="text-3xl font-bold text-center mb-12 text-white">Frequently asked questions</h2>
                        <p className="text-center text-gray-300 mb-12">Direct answers to common questions about Kilo Code.</p>
                        <div className="space-y-6">
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-2">Is Kilo Code free?</CardTitle>
                                    <CardDescription>Yes, Kilo Code is open source and free to use under the Apache-2.0 license.</CardDescription>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-2">How does Kilo handle code privacy?</CardTitle>
                                    <CardDescription>Your code privacy is our top priority. All processing happens locally or through secure, encrypted connections.</CardDescription>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-2">What IDEs does Kilo support?</CardTitle>
                                    <CardDescription>Kilo supports VS Code, JetBrains IDEs (IntelliJ, PyCharm, WebStorm), and CLI environments.</CardDescription>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-2">How do Cloud Agents work?</CardTitle>
                                    <CardDescription>Cloud Agents run in our secure infrastructure, providing 24/7 availability and access to the latest AI models.</CardDescription>
                                </CardContent>
                            </Card>
                            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                                <CardContent className="p-6">
                                    <CardTitle className="text-lg mb-2">Why switch from Cursor to Kilo Code?</CardTitle>
                                    <CardDescription>Kilo Code offers more agent modes, better model support, and open source transparency.</CardDescription>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-4xl font-bold mb-6 text-white">Ready to get started?</h2>
                        <p className="text-xl text-gray-300 mb-12">Choose your path — an always-on AI assistant for life, or a coding agent for your IDE.</p>
                        <div className="grid md:grid-cols-2 gap-8">
                            <Card className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border-white/10">
                                <CardContent className="p-8 text-center">
                                    <div className="text-6xl mb-4">🦞</div>
                                    <CardTitle className="text-2xl mb-4">KiloClaw</CardTitle>
                                    <CardDescription className="mb-6">Personal 24/7 Assistant<br/>AI for everyday life — manage your inbox, calendar, and your whole life.</CardDescription>
                                    <Button className="bg-purple-600 hover:bg-purple-700 w-full">Get your Assistant</Button>
                                </CardContent>
                            </Card>
                            <Card className="bg-gradient-to-br from-green-600/20 to-blue-600/20 border-white/10">
                                <CardContent className="p-8 text-center">
                                    <div className="text-6xl mb-4">⚡</div>
                                    <CardTitle className="text-2xl mb-4">Kilo Code</CardTitle>
                                    <CardDescription className="mb-6">Open Source Coding Agent<br/>Write, debug, and refactor code in VS Code, JetBrains, or CLI. 500+ models.</CardDescription>
                                    <Button className="bg-green-600 hover:bg-green-700 w-full">Start Coding</Button>
                                </CardContent>
                            </Card>
                        </div>
                        <p className="text-gray-400 mt-8">THIS IS EXAMPLE</p>
                    </div>
                </section>

                <footer className='relative z-10 px-6 py-8 border-t border-white/10'>
                    <div className='max-w-7xl mx-auto text-center text-gray-400'>
                        <p>© 2026 Murjan AI. All rights reserved.</p>
                    </div>
                </footer>
            </div>
        </>
    );
}
