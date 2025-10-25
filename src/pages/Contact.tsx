import React, { useState } from "react";
import { Mail, Phone, MessageCircle, Clock, CheckCircle2 } from "lucide-react";
import Navbar from "../components/landing/Navbar";
import Footer from "../components/landing/Footer";

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: "Phone",
      details: "+250 788 732 295 / +250 788 338 877",
    },
    {
      icon: <Mail className="w-6 h-6 text-emerald-600" />,
      title: "Email",
      details: "support@skaffmoneyhost.com",
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-indigo-600" />,
      title: "Live Chat",
      details: "Available in your dashboard",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    try {
      // Simulate API call
      await new Promise((res) => setTimeout(res, 900));
      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold">Contact Support</h1>
          <p className="text-slate-300 mt-2">
            We're here to help — send us a message and we'll get back to you
            shortly.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Contact Methods
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                Choose the method that works best for you.
              </p>
              <div className="space-y-3">
                {contactMethods.map((m, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="p-2 bg-slate-100 rounded-md">{m.icon}</div>
                    <div>
                      <div className="font-medium text-slate-900">
                        {m.title}
                      </div>
                      <div className="text-sm text-slate-600">{m.details}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h4 className="font-semibold text-slate-900 mb-2">
                Support Hours
              </h4>
              <div className="text-sm text-slate-600 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Mon - Sun: 6AM - 10PM
              </div>
            </div>

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5" />
                <div>Your message was sent. We'll respond soon.</div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Send us a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  type="email"
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
                />
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none"
                />
              </div>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                required
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none min-h-[140px]"
              />

              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  Prefer other methods? Call{" "}
                  <a
                    className="text-slate-700 font-medium"
                    href="tel:+250788732295"
                  >
                    +250 788 732 295
                  </a>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className={`inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors ${
                    loading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
