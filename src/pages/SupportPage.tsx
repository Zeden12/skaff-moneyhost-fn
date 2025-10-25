import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";
import {
  Search,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  HelpCircle,
  FileText,
  MessageSquare,
  User,
  Star,
  CheckCircle2,
} from "lucide-react";

const SupportPage = () => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");

  // FAQ Categories and Questions
  const faqCategories = [
    {
      id: "general",
      name: "General",
      icon: <HelpCircle className="w-5 h-5" />,
      questions: [
        {
          question: "What is Skaff Money Host?",
          answer:
            "Skaff Money Host is a platform that helps you grow your money through verified share investments and local agent withdrawals. We provide secure and accessible investment opportunities.",
        },
        {
          question: "How do I create an account?",
          answer:
            "Click on the 'Get Started' button on our homepage, fill in your details, verify your email, and complete your profile setup. It takes less than 5 minutes!",
        },
        {
          question: "Is my money safe with Skaff Money Host?",
          answer:
            "Yes, we use bank-level security measures and all investments are verified. Your funds are protected with multiple security layers.",
        },
      ],
    },
    {
      id: "investments",
      name: "Investments",
      icon: <FileText className="w-5 h-5" />,
      questions: [
        {
          question: "How do I start investing?",
          answer:
            "After creating your account, go to the Investments section, browse available opportunities, and choose the one that matches your goals. Minimum investment starts at RWF 10,000.",
        },
        {
          question: "What is the minimum investment amount?",
          answer:
            "The minimum investment amount is RWF 10,000. There's no maximum limit for verified investors.",
        },
        {
          question: "How are returns calculated?",
          answer:
            "Returns are calculated based on the performance of your chosen investment portfolio. You can track real-time performance in your dashboard.",
        },
      ],
    },
    {
      id: "withdrawals",
      name: "Withdrawals",
      icon: <MessageSquare className="w-5 h-5" />,
      questions: [
        {
          question: "How do I withdraw my money?",
          answer:
            "Go to your dashboard, click 'Withdraw', select your preferred agent, enter the amount, and complete the verification process. Withdrawals are processed within 24 hours.",
        },
        {
          question: "Are there any withdrawal fees?",
          answer:
            "Standard withdrawal fees apply depending on the amount and agent. Fees range from 1% to 3% of the withdrawal amount.",
        },
        {
          question: "How long do withdrawals take?",
          answer:
            "Most withdrawals are processed within 2-4 hours during business days. Weekend withdrawals may take up to 24 hours.",
        },
      ],
    },
    {
      id: "account",
      name: "Account",
      icon: <User className="w-5 h-5" />,
      questions: [
        {
          question: "How do I reset my password?",
          answer:
            "Click 'Forgot Password' on the login page, enter your email, and follow the instructions sent to your inbox to reset your password.",
        },
        {
          question: "Can I have multiple accounts?",
          answer:
            "No, each individual is allowed only one account to maintain security and compliance with our policies.",
        },
        {
          question: "How do I update my personal information?",
          answer:
            "Go to your profile settings in the dashboard, edit your information, and save changes. Some changes may require verification.",
        },
      ],
    },
  ];

  // Contact Methods
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Phone Support",
      description: "Speak directly with our support team",
      details: "+250 788 123 456",
      availability: "24/7 Available",
      action: "Call Now",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email Support",
      description: "Send us an email and we'll respond quickly",
      details: "support@skaffmoneyhost.rw",
      availability: "Response within 2 hours",
      action: "Send Email",
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Live Chat",
      description: "Instant messaging with our support agents",
      details: "Available in your dashboard",
      availability: "Mon-Sun: 6AM - 10PM",
      action: "Start Chat",
    },
  ];

  // Filter questions based on search
  const filteredQuestions = faqCategories
    .flatMap((category) =>
      category.questions.map((q) => ({ ...q, category: category.name }))
    )
    .filter(
      (q) =>
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navbar />
     
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              How can we help you?
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Get answers to your questions about investments, withdrawals, and
              account management.
            </p>

           
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-black/20"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400">
                  {method.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{method.title}</h3>
                  <p className="text-sm text-slate-400">{method.description}</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <p className="text-sm font-medium text-white">
                  {method.details}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Clock className="w-4 h-4" />
                  {method.availability}
                </div>
              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 font-medium hover:shadow-lg hover:shadow-blue-500/20">
                {method.action}
              </button>
            </div>
          ))}
        </div>

       
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-lg border border-slate-700/50 overflow-hidden">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-400 mt-2">
              Quick answers to common questions
            </p>
          </div>

          {/* Category Tabs */}
          <div className="border-b border-slate-700/50">
            <div className="flex overflow-x-auto scrollbar-hide">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
                    activeCategory === category.id
                      ? "border-blue-500 text-blue-400 bg-blue-500/10"
                      : "border-transparent text-slate-400 hover:text-white hover:bg-slate-700/50"
                  }`}
                >
                  {category.icon}
                  <span className="font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

        
          <div className="p-6">
            {searchQuery ? (
           
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  Search Results ({filteredQuestions.length})
                </h3>
                {filteredQuestions.length > 0 ? (
                  filteredQuestions.map((item, index) => (
                    <div
                      key={index}
                      className="border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/50 transition-colors bg-slate-800/30"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-white mb-2">
                            {item.question}
                          </h4>
                          <p className="text-slate-300 text-sm">
                            {item.answer}
                          </p>
                          <span className="inline-block mt-2 px-2 py-1 bg-slate-700/50 text-slate-300 text-xs rounded">
                            {item.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">
                      No results found for "{searchQuery}"
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      Try different keywords or contact our support team
                    </p>
                  </div>
                )}
              </div>
            ) : (
        
              <div className="space-y-4">
                {faqCategories
                  .find((cat) => cat.id === activeCategory)
                  ?.questions.map((item, index) => (
                    <div
                      key={index}
                      className="border border-slate-700/50 rounded-lg p-4 hover:border-slate-600/50 transition-colors bg-slate-800/30"
                    >
                      <h4 className="font-semibold text-white mb-2">
                        {item.question}
                      </h4>
                      <p className="text-slate-300 text-sm">{item.answer}</p>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

 
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white mt-12 border border-blue-500/20">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
            <p className="text-blue-100 mb-6">
              Our support team is here to help you with any questions or issues
              you might have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Contact Support
              </Link>
              <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>

     
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex justify-center mb-2">
              <Star className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="text-2xl font-bold text-white">4.9/5</div>
            <div className="text-sm text-slate-400">Customer Rating</div>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex justify-center mb-2">
              <Clock className="w-8 h-8 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-white">2h</div>
            <div className="text-sm text-slate-400">Avg. Response Time</div>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex justify-center mb-2">
              <CheckCircle2 className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white">98%</div>
            <div className="text-sm text-slate-400">Issues Resolved</div>
          </div>
          <div className="text-center bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <div className="flex justify-center mb-2">
              <User className="w-8 h-8 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white">10K+</div>
            <div className="text-sm text-slate-400">Happy Investors</div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SupportPage;
