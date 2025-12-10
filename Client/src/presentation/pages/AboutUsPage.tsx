import NavBar from "../components/LandingPage/NaviBar";
import { Footer } from "../components/LandingPage/Footer";
import { Sparkles, Map, Users, Lightbulb } from "lucide-react";

export default function AboutUsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
            <NavBar />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-orange-100/40 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-amber-100/40 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

                <div className="container mx-auto px-8 relative z-10">
                    {/* Hero Title */}
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h1 className="text-6xl md:text-7xl font-bold 
                                       text-slate-900 mb-6 leading-tight">
                            Meet
                            <br />
                            <span className="text-transparent bg-clip-text 
                                             bg-gradient-to-r from-orange-600 to-amber-600">
                                VoyAIage.
                            </span>
                        </h1>
                    </div>

                    {/* Main Content */}
                    <div className="max-w-3xl mx-auto">
                        {/* Introduction */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 
                                        md:p-12 shadow-lg border border-white/50 mb-12">
                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                Traditional travel planning tools can be time-consuming and overwhelming,
                                requiring you to bounce from website to website and endlessly scroll through
                                options for inspiration and validation.
                            </p>

                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                Generic AI tools like ChatGPT can save you time, but they only provide plain
                                text responses that lack personalization and actionable insights. Plus, they
                                don't help organize your travel plans or create shareable itineraries.
                            </p>

                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                So we developed <span className="font-semibold text-slate-900">VoyAIage</span>,
                                the most personalized way to discover, plan and organize any adventure - around
                                the world or in your own backyard.
                            </p>

                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                VoyAIage leverages conversational AI and comprehensive travel data to provide you with:
                            </p>

                            <ul className="space-y-3 mb-6">
                                <li className="flex items-start gap-3 text-slate-600 text-lg">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 
                                                     flex items-center justify-center mt-1">
                                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                    </span>
                                    Personalized travel suggestions
                                </li>
                                
                                <li className="flex items-start gap-3 text-slate-600 text-lg">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 
                                                     flex items-center justify-center mt-1">
                                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                    </span>
                                    Customizable and shareable itineraries
                                </li>
                                
                                <li className="flex items-start gap-3 text-slate-600 text-lg">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 
                                                     flex items-center justify-center mt-1">
                                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                    </span>
                                    Beautiful photos, interactive maps and detailed information
                                </li>

                                <li className="flex items-start gap-3 text-slate-600 text-lg">
                                    <span className="flex-shrink-0 w-6 h-6 rounded-full mt-1
                                                     bg-orange-100 flex items-center justify-center">
                                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                    </span>
                                    And the ability to organize everything all in one place
                                </li>
                            </ul>

                            <p className="text-slate-600 text-lg leading-relaxed">
                                In short, we bring you the world and empower you to experience it in a better way - your way.
                            </p>

                            <p className="text-slate-600 text-lg leading-relaxed mt-6 font-medium">
                                If you're ready to travel differently, let's go!
                            </p>

                            <div className="mt-8">
                                <a
                                    href="/chat"
                                    className="inline-flex items-center gap-2 px-8 py-4 
                                               bg-gradient-to-r from-gray-900 to-slate-800 
                                               text-white rounded-full hover:shadow-xl 
                                               hover:shadow-orange-500/20 transition-all 
                                               duration-300 text-lg font-medium"
                                >
                                    Get started
                                    <Sparkles className="w-4 h-4" />
                                </a>
                            </div>
                        </div>

                        {/* Our Journey Section */}
                        <div className="bg-white/60 backdrop-blur-sm rounded-3xl 
                                        p-8 md:p-12 shadow-lg border border-white/50">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-12 h-12 bg-orange-50 rounded-full 
                                                flex items-center justify-center">
                                    <Map className="w-6 h-6 text-orange-600" />
                                </div>

                                <h2 className="text-3xl font-bold text-slate-900">
                                    Our Journey
                                </h2>
                            </div>

                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                VoyAIage was born from a passion for making travel planning as exciting as
                                the journey itself. We believe that discovering new destinations and creating
                                memorable experiences should be effortless and personalized.
                            </p>

                            <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                Our platform combines cutting-edge AI technology with comprehensive travel
                                data to deliver intelligent recommendations tailored to your unique preferences.
                                Whether you're planning a weekend getaway or a month-long adventure, VoyAIage
                                adapts to your travel style.
                            </p>

                            {/* Feature Cards */}
                            <div className="grid md:grid-cols-3 gap-6 mt-8">
                                <div className="bg-white/80 rounded-2xl p-6 
                                                border border-orange-100">
                                    <div className="w-10 h-10 bg-orange-100 rounded-full 
                                                    flex items-center justify-center mb-4">
                                        <Lightbulb className="w-5 h-5 text-orange-600" />
                                    </div>

                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                                        AI-Powered
                                    </h3>

                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Conversational AI that understands your preferences and provides personalized recommendations
                                    </p>
                                </div>

                                <div className="bg-white/80 rounded-2xl p-6 border border-orange-100">
                                    <div className="w-10 h-10 bg-orange-100 rounded-full 
                                                    flex items-center justify-center mb-4">
                                        <Map className="w-5 h-5 text-orange-600" />
                                    </div>

                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                                        Interactive Maps
                                    </h3>

                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Visualize your journey with beautiful, interactive maps and location details
                                    </p>
                                </div>

                                <div className="bg-white/80 rounded-2xl p-6 border border-orange-100">
                                    <div className="w-10 h-10 bg-orange-100 rounded-full 
                                                    flex items-center justify-center mb-4">
                                        <Users className="w-5 h-5 text-orange-600" />
                                    </div>

                                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                                        Share & Collaborate
                                    </h3>

                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Create shareable itineraries and collaborate with fellow travelers
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}
