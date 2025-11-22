import React, { useEffect, useState } from "react";
import { User, Mail, Smartphone, Lock, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { getUserProfile, updateUserProfile } from "../api";

function UserProfile() {

    const [user, setUser] = useState(JSON.parse(localStorage.getItem("raynott_user") || "{}"));
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({ fullName: user.fullName || "", email: user.email || "", phone: user.phone || "" });

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const res = await getUserProfile();
                setUser(res.data);
                setForm({ fullName: res.data.fullName || "", email: res.data.email || "", phone: res.data.phone || "" });
                localStorage.setItem("raynott_user", JSON.stringify(res.data));
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await updateUserProfile(form);
            setUser(res.data);
            localStorage.setItem("raynott_user", JSON.stringify(res.data));
            alert("Profile updated");
        } catch (err) {
            console.error(err);
            alert("Failed to update profile");
        } finally {
            setSaving(false);
        }
    };


    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-12">
                <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl">
                    <div className="mb-8">
                        <Link to="/dashboard" className="text-gray-400 hover:text-white transition flex items-center space-x-2">
                            <ArrowLeft size={18} />
                            <span>Back to Dashboard</span>
                        </Link>
                    </div>

                    <div className="text-center mb-10">
                        <User className="w-16 h-16 mx-auto text-purple-400 bg-white/10 p-3 rounded-full mb-4" size={40} />
                        <h2 className="text-3xl font-bold text-white mb-2">{user?.fullName || "User"}</h2>
                        <p className="text-gray-400">{user?.plan || "Member"}</p>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                                <User size={20} className="text-purple-400" />
                                <span>Personal Information</span>
                            </h3>
                            <div className="space-y-3 text-gray-300">
                                <p className="flex items-center space-x-3">
                                    <Mail size={18} className="text-pink-400" />{" "}
                                    <input value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} className="bg-transparent outline-none" />
                                </p>
                                <p className="flex items-center space-x-3">
                                    <Smartphone size={18} className="text-pink-400" />{" "}
                                    <input value={form.phone} onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))} className="bg-transparent outline-none" />
                                </p>
                                <p className="flex items-center space-x-3">
                                    <span className={`inline-block w-3 h-3 rounded-full ${user?.status === "Active" ? "bg-green-500" : "bg-red-500"}`}></span>
                                    <span>Status: {user?.status}</span>
                                </p>
                            </div>
                            <button onClick={handleSave} disabled={saving} className="mt-6 w-full py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition">
                                {saving ? "Saving..." : "Edit Profile"}
                            </button>
                        </div>

                        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
                                <Lock size={20} className="text-purple-400" />
                                <span>Security</span>
                            </h3>
                            <div className="space-y-3 text-gray-300">
                                <p>Last Login: {new Date(user?.updatedAt || Date.now()).toLocaleString()}</p>
                                <p>Two-Factor Authentication: <strong>Enabled</strong></p>
                            </div>
                            <button className="mt-6 w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-xl transition">
                                Change Password
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default UserProfile