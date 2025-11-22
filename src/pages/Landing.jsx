import React, { useState, useEffect } from 'react';
import { Menu, X, TrendingUp, Shield, Zap, Users, ChevronRight, ArrowRight, CheckCircle, DollarSign, CreditCard, PieChart, BarChart3, Star, Globe, Lock, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../App.css';

function Landing() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        setIsMenuOpen(false); // Close menu on mobile
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>

            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
                {/* Navigation */}
                <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16">
                            <Link to="/" className="flex items-center space-x-2">
                                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                                    <TrendingUp className="text-white" size={24} />
                                </div>
                                <span className="text-2xl font-bold text-white">Raynott</span>
                            </Link>

                            <div className="hidden md:flex space-x-8">
                                <button onClick={() => scrollToSection('home')} className="text-gray-300 hover:text-white transition">Home</button>
                                <button onClick={() => scrollToSection('features')} className="text-gray-300 hover:text-white transition">Features</button>
                                <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-white transition">Services</button>
                                <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-white transition">Pricing</button>
                                <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-white transition">Contact</button>
                            </div>

                            <div className="hidden md:flex items-center space-x-4">
                                <Link to="/support" className="px-4 py-2 text-white hover:text-purple-400 transition flex items-center space-x-2">
                                    <Users size={18} />
                                    <span>Support</span>
                                </Link>
                                <Link to="/login" className="px-4 py-2 text-white hover:text-purple-400 transition">
                                    Login
                                </Link>
                                <Link to="/signup" className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg hover:scale-105 transition">
                                    Sign Up
                                </Link>
                            </div>

                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>

                    {isMenuOpen && (
                        <div className="md:hidden bg-slate-800 border-t border-slate-700">
                            <div className="px-4 py-4 space-y-3">
                                <button onClick={() => scrollToSection('home')} className="block text-gray-300 hover:text-white">Home</button>
                                <button onClick={() => scrollToSection('features')} className="block text-gray-300 hover:text-white">Features</button>
                                <button onClick={() => scrollToSection('services')} className="block text-gray-300 hover:text-white">Services</button>
                                <button onClick={() => scrollToSection('pricing')} className="block text-gray-300 hover:text-white">Pricing</button>
                                <button onClick={() => scrollToSection('contact')} className="block text-gray-300 hover:text-white">Contact</button>
                                <Link
                                    to="/support"
                                    className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition flex items-center justify-center space-x-2"
                                >
                                    <Users size={18} />
                                    <span>Support</span>
                                </Link>
                                <Link
                                    to="/login"
                                    className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition block text-center"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg block text-center"
                                >
                                    Sign Up
                                </Link>
                            </div>
                        </div>
                    )}
                </nav>

                {/* Hero Section */}
                <section id="home" className="pt-32 pb-20 px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                                    The Future of <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Digital Finance</span>
                                </h1>
                                <p className="text-xl text-gray-300">
                                    Experience seamless banking, smart investments, and secure transactions all in one powerful platform.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link to="/signup" className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-2xl hover:scale-105 transition flex items-center justify-center space-x-2">
                                        <span>Start Free Trial</span>
                                        <ArrowRight size={20} />
                                    </Link>
                                    <button className="px-8 py-4 bg-white/10 backdrop-blur-lg text-white rounded-lg hover:bg-white/20 transition">
                                        Watch Demo
                                    </button>
                                </div>
                                <div className="flex items-center space-x-8 pt-4">
                                    <div>
                                        <div className="text-3xl font-bold text-white">500K+</div>
                                        <div className="text-gray-400">Active Users</div>
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold text-white">$2B+</div>
                                        <div className="text-gray-400">Transactions</div>
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold text-white">99.9%</div>
                                        <div className="text-gray-400">Uptime</div>
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                                    <div className="space-y-4">
                                        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-gray-300">Total Balance</span>
                                                <TrendingUp className="text-green-400" size={20} />
                                            </div>
                                            <div className="text-4xl font-bold text-white">$124,563.00</div>
                                            <div className="text-green-400 text-sm mt-2">+12.5% this month</div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                                                <DollarSign className="text-purple-400 mb-2" size={24} />
                                                <div className="text-sm text-gray-300">Income</div>
                                                <div className="text-xl font-bold text-white">$8,432</div>
                                            </div>
                                            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4">
                                                <CreditCard className="text-pink-400 mb-2" size={24} />
                                                <div className="text-sm text-gray-300">Expenses</div>
                                                <div className="text-xl font-bold text-white">$3,210</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-20 px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                                Powerful Features for Modern Finance
                            </h2>
                            <p className="text-xl text-gray-300">Everything you need to manage your financial life</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: Shield, title: 'Bank-Grade Security', desc: 'Military-grade encryption and biometric authentication keep your data safe', color: 'from-blue-500 to-cyan-500' },
                                { icon: Zap, title: 'Instant Transfers', desc: 'Send and receive money in seconds with zero fees on all transactions', color: 'from-purple-500 to-pink-500' },
                                { icon: PieChart, title: 'Smart Analytics', desc: 'AI-powered insights help you make better financial decisions', color: 'from-green-500 to-emerald-500' },
                                { icon: Smartphone, title: 'Mobile First', desc: 'Manage your finances anywhere with our powerful mobile app', color: 'from-orange-500 to-red-500' },
                                { icon: Globe, title: 'Global Payments', desc: 'Send money worldwide with the best exchange rates', color: 'from-indigo-500 to-purple-500' },
                                { icon: BarChart3, title: 'Investment Tools', desc: 'Build wealth with our automated investment platform', color: 'from-yellow-500 to-orange-500' }
                            ].map((feature, idx) => (
                                <div key={idx} className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition group cursor-pointer">
                                    <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-xl inline-block mb-4 group-hover:scale-110 transition`}>
                                        <feature.icon className="text-white" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                                    <p className="text-gray-300">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="py-20 px-4 bg-black/20">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h2>
                            <p className="text-xl text-gray-300">Comprehensive financial solutions for everyone</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            {[
                                { title: 'Personal Banking', items: ['Checking & Savings', 'Credit Cards', 'Personal Loans', 'Mortgage Solutions'] },
                                { title: 'Business Solutions', items: ['Business Accounts', 'Merchant Services', 'Payroll Management', 'Business Loans'] },
                                { title: 'Investment Services', items: ['Stock Trading', 'Mutual Funds', 'Retirement Planning', 'Portfolio Management'] },
                                { title: 'Insurance', items: ['Life Insurance', 'Health Insurance', 'Property Insurance', 'Travel Insurance'] }
                            ].map((service, idx) => (
                                <div key={idx} className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                                    <h3 className="text-2xl font-bold text-white mb-6">{service.title}</h3>
                                    <ul className="space-y-3">
                                        {service.items.map((item, i) => (
                                            <li key={i} className="flex items-center space-x-3 text-gray-300">
                                                <CheckCircle className="text-green-400" size={20} />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className="mt-6 text-purple-400 hover:text-purple-300 flex items-center space-x-2 transition">
                                        <span>Learn More</span>
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="py-20 px-4">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
                            <p className="text-xl text-gray-300">Choose the plan that's right for you</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { name: 'Starter', price: '$0', features: ['Basic Banking', 'Mobile App', '24/7 Support', 'Up to 10 transfers/month'], popular: false },
                                { name: 'Professional', price: '$29', features: ['Everything in Starter', 'Unlimited transfers', 'Investment tools', 'Priority support', 'Advanced analytics'], popular: true },
                                { name: 'Enterprise', price: '$99', features: ['Everything in Pro', 'Dedicated manager', 'Custom solutions', 'API access', 'White-label options'], popular: false }
                            ].map((plan, idx) => (
                                <div key={idx} className={`rounded-2xl p-8 border ${plan.popular ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500 scale-105' : 'bg-white/5 border-white/10'} backdrop-blur-lg`}>
                                    {plan.popular && (
                                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
                                            MOST POPULAR
                                        </div>
                                    )}
                                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                                    <div className="mb-6">
                                        <span className="text-5xl font-bold text-white">{plan.price}</span>
                                        <span className="text-gray-300">/month</span>
                                    </div>
                                    <ul className="space-y-3 mb-8">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center space-x-3 text-gray-300">
                                                <CheckCircle className="text-green-400" size={20} />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className={`w-full py-3 rounded-lg font-semibold transition ${plan.popular ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-xl' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                                        Get Started
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 px-4 bg-black/20">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Trusted by Thousands</h2>
                            <p className="text-xl text-gray-300">See what our customers say about us</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { name: 'Sarah Johnson', role: 'Entrepreneur', text: 'Raynott has transformed how I manage my business finances. The analytics are incredibly helpful!' },
                                { name: 'Michael Chen', role: 'Software Engineer', text: 'The best fintech app I\'ve used. Fast, secure, and the UI is absolutely beautiful.' },
                                { name: 'Emily Rodriguez', role: 'Freelancer', text: 'Managing multiple income streams has never been easier. Highly recommend!' }
                            ].map((testimonial, idx) => (
                                <div key={idx} className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                                    <div className="flex mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="text-yellow-400 fill-current" size={20} />
                                        ))}
                                    </div>
                                    <p className="text-gray-300 mb-6">{testimonial.text}</p>
                                    <div>
                                        <div className="font-bold text-white">{testimonial.name}</div>
                                        <div className="text-sm text-gray-400">{testimonial.role}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="py-20 px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in Touch</h2>
                            <p className="text-xl text-gray-300">Have questions? We'd love to hear from you</p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
                            <div className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <input type="text" placeholder="First Name" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500" />
                                    <input type="text" placeholder="Last Name" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500" />
                                </div>
                                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500" />
                                <textarea rows="6" placeholder="Your Message" className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"></textarea>
                                <button onClick={(e) => e.preventDefault()} className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition">
                                    Send Message
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-black/40 py-12 px-4 border-t border-white/10">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid md:grid-cols-4 gap-8 mb-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
                                        <TrendingUp className="text-white" size={24} />
                                    </div>
                                    <span className="text-2xl font-bold text-white">Raynott</span>
                                </div>
                                <p className="text-gray-400">The future of digital finance, today.</p>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-4">Product</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition">Features</button></li>
                                    <li><button onClick={() => scrollToSection('pricing')} className="hover:text-white transition">Pricing</button></li>
                                    <li><a href="#" className="hover:text-white transition">Security</a></li>
                                    <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-4">Company</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white transition">About</a></li>
                                    <li><a href="#" className="hover:text-white transition">Blog</a></li>
                                    <li><a href="#" className="hover:text-white transition">Careers</a></li>
                                    <li><a href="#" className="hover:text-white transition">Press</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-4">Legal</h4>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                                    <li><a href="#" className="hover:text-white transition">Terms</a></li>
                                    <li><a href="#" className="hover:text-white transition">Security</a></li>
                                    <li><a href="#" className="hover:text-white transition">Compliance</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
                            <p>&copy; 2025 Raynott Fintech. All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>

    )
}

export default Landing