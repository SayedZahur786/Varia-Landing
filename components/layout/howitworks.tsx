import { BentoCard, BentoGrid } from '@/components/ui/bento-grid'

export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            title: "Describe Your Agent",
            description: "Tell us what you want your AI to do in plain English. No technical jargon required.",
            example: "Create a customer service bot that answers pricing questions and helps users start free trials",
            keyPoints: ["Plain English description", "No coding knowledge needed", "Natural conversation"],
            color: "blue",
            icon: "💬",
            time: "1 min"
        },
        {
            number: "02", 
            title: "Upload Your Knowledge",
            description: "Add your business docs and data sources. Your AI becomes an expert overnight.",
            features: ["📄 PDFs", "🌐 Website", "📊 Spreadsheets", "💬 Chat Logs"],
            keyPoints: ["Auto-extraction", "Instant learning", "Secure & encrypted"],
            color: "green",
            icon: "📚",
            time: "3 min"
        },
        {
            number: "03",
            title: "Test & Customize", 
            description: "Fine-tune responses and test conversations. Perfect your agent's personality.",
            features: ["Live testing", "Response tuning"],
            keyPoints: ["Interactive testing", "Confidence scoring", "A/B testing"],
            color: "purple",
            icon: "⚙️",
            time: "5 min"
        },
        {
            number: "04",
            title: "Deploy Everywhere",
            description: "One-click deployment across all platforms. No coding required.",
            platforms: ["💬 Website"],
            keyPoints: ["One-click deploy", "99.9% uptime", "Global CDN"],
            color: "orange",
            icon: "🚀",
            time: "1 min"
        }
    ];

    return (
        <div id="how-it-works" className="bg-gray-900 py-20 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        From Idea to Live Agent in <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">4 Simple Steps</span>
                    </h2>
                    <div className="inline-flex items-center gap-2 bg-green-500/20 border-2 border-green-500/40 px-4 py-2 rounded-full mb-4">
                        <span className="text-green-400 text-lg">⚡</span>
                        <span className="text-green-300 font-bold text-sm">30-60 minutes total • No coding required</span>
                    </div>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative">
                            {/* Main Content Card */}
                            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-[1.02] group h-full">
                                <div className="space-y-6">
                                    {/* Header with Icon */}
                                    <div className="flex items-start gap-4">
                                        <div className="relative">
                                            <div className={`w-16 h-16 bg-gradient-to-br from-${step.color}-500 to-${step.color}-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                                {step.icon}
                                            </div>
                                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
                                                {step.number}
                                            </div>
                                        </div>
                                        
                                        <div className="flex-1">
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                                                <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                                                    {step.title}
                                                </h3>
                                                <div className={`inline-flex items-center gap-2 bg-${step.color}-500/20 border border-${step.color}-500/40 px-3 py-1.5 rounded-full text-${step.color}-300 font-bold text-xs shadow-lg`}>
                                                    <span className="text-sm">⏱️</span>
                                                    {step.time}
                                                </div>
                                            </div>
                                            
                                            <p className="text-base text-gray-300 leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Key Points */}
                                    <div className="space-y-4">
                                        <h4 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
                                            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                                            Key Features
                                        </h4>
                                        <div className="space-y-3">
                                            {step.keyPoints.map((point, pointIndex) => (
                                                <div key={pointIndex} className={`group flex items-center gap-3 bg-gradient-to-r from-gray-800/40 to-gray-700/40 border border-gray-600/30 px-4 py-3 rounded-xl hover:from-${step.color}-500/10 hover:to-${step.color}-600/10 hover:border-${step.color}-500/40 hover:shadow-lg hover:shadow-${step.color}-500/10 transition-all duration-300`}>
                                                    <div className={`w-5 h-5 bg-gradient-to-br from-${step.color}-400 to-${step.color}-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-sm group-hover:scale-110 group-hover:rotate-12 transition-all duration-200`}>
                                                        ✓
                                                    </div>
                                                    <span className="text-gray-200 font-medium text-sm group-hover:text-white transition-colors duration-200">{point}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Example */}
                                    {step.example && (
                                        <div className={`bg-gradient-to-r from-${step.color}-500/10 to-${step.color}-600/10 border border-${step.color}-500/30 p-4 rounded-xl relative overflow-hidden`}>
                                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-${step.color}-500 to-${step.color}-600"></div>
                                            <div className="flex items-start gap-2">
                                                <div className="text-lg">💡</div>
                                                <div>
                                                    <h5 className="text-sm font-semibold text-gray-200 mb-1">Example:</h5>
                                                    <p className="text-gray-200 text-sm italic leading-relaxed">"{step.example}"</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Features/Platforms */}
                                    {(step.features || step.platforms) && (
                                        <div className="space-y-3">
                                            <h4 className="text-sm font-semibold text-gray-200">
                                                {step.features ? 'Supported Formats:' : 'Deploy To:'}
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {(step.features || step.platforms).map((item, itemIndex) => (
                                                    <div key={itemIndex} className={`flex items-center gap-2 bg-gray-800/50 border border-gray-600/50 px-3 py-2 rounded-lg hover:bg-${step.color}-500/10 hover:border-${step.color}-500/30 transition-all duration-200 group/item`}>
                                                        <span className="text-sm group-hover/item:scale-110 transition-transform duration-200">{item.split(' ')[0]}</span>
                                                        <span className="text-gray-200 font-medium text-xs">{item.split(' ').slice(1).join(' ')}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}