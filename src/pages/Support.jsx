import React, { useState } from "react";
import { Headset, Mail, FileText, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { submitSupportTicket } from "../api";

function Support() {

    const supportOptions = [
        { icon: Headset, title: "Live Chat Support", desc: "Connect with a representative instantly.", color: "text-purple-400", buttonText: "Start Chat" },
        { icon: Mail, title: "Email Us", desc: "Receive a response within 24 hours.", color: "text-pink-400", buttonText: "Send Email" },
        { icon: FileText, title: "Help Center & FAQ", desc: "Find answers to common questions.", color: "text-cyan-400", buttonText: "Visit FAQ" },
    ];

    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmitTicket = async () => {
        if (!message.trim()) return alert("Please describe your issue");
        setSubmitting(true);
        try {
            await submitSupportTicket({ message });
            alert("Ticket submitted. We will contact you soon.");
            setMessage("");
        } catch (err) {
            console.error(err);
            alert("Failed to submit ticket");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-12">
                <div className="max-w-4xl mx-auto py-12">
                    <div className="mb-10">
                        <Link to="/" className="text-gray-400 hover:text-white transition flex items-center space-x-2">
                            <ArrowLeft size={18} />
                            <span>Back to Home</span>
                        </Link>
                    </div>

                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How Can We Help?</h2>
                        <p className="text-xl text-gray-300">Choose an option below to get the support you need.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {supportOptions.map((option, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 text-center hover:bg-white/10 transition group">
                                <option.icon className={`w-12 h-12 mx-auto ${option.color} mb-4`} />
                                <h3 className="text-2xl font-bold text-white mb-3">{option.title}</h3>
                                <p className="text-gray-300 mb-6">{option.desc}</p>
                                <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-xl transition">
                                    {option.buttonText}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <h3 className="text-2xl font-bold text-white mb-4">Submit a Ticket</h3>
                        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                            <textarea
                                rows="4"
                                placeholder="Describe your issue in detail..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 mb-4"
                            ></textarea>
                            <button
                                onClick={handleSubmitTicket}
                                disabled={submitting}
                                className="w-full py-3 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition"
                            >
                                {submitting ? "Submitting..." : "Submit Ticket"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Support