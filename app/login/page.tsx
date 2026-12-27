"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [authError, setAuthError] = useState(false);
  useEffect(() => { setAuthError(new URLSearchParams(window.location.search).has("error")); }, []);

  async function signInWithGoogle() {
    setLoading(true);
    setMessage("");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
      setMessage("Google sign-in is not configured yet. Add your Supabase URL and anon key to the environment variables.");
      setLoading(false);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` }
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <div className="login-ambient login-ambient-a" />
      <div className="login-ambient login-ambient-b" />
      <header className="login-top"><Link href="/" className="login-brand"><span className="login-mark">N</span><span>NEXUS</span></Link><span className="login-top-note">A PERSONAL COMMAND CENTRE</span></header>
      <section className="login-content">
        <div className="login-seal"><span>N</span><i/><i/><i/></div>
        <div className="eyebrow login-eyebrow"><Sparkles size={13}/> YOUR SPACE BEGINS HERE</div>
        <h1>Enter your<br/><em>own orbit.</em></h1>
        <p className="login-description">One considered space for your plans, focus, notes and ambitions. Pick up where you left off, wherever you are.</p>
        <button className="google-button" onClick={signInWithGoogle} disabled={loading}>
          <span className="google-g">G</span>{loading ? "Connecting…" : "Continue with Google"}<ArrowUpRight size={16}/>
        </button>
        {message && <p className="login-message" role="alert">{message}</p>}
        {authError && <p className="login-message" role="alert">Sign-in could not be completed. Please try again.</p>}
        <div className="login-security"><ShieldCheck size={14}/><span>Your workspace is private to your account.</span></div>
      </section>
      <footer className="login-footer"><span>Ｎ NEXUS · BUILT FOR INTENTION</span><Link href="/"><ArrowLeft size={13}/> Back to preview</Link></footer>
    </main>
  );
}