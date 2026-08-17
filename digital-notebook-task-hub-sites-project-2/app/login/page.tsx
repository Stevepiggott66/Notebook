import type { Metadata } from "next";
import Link from "next/link";
import { chatGPTSignInPath } from "../chatgpt-auth";

export const metadata: Metadata = {
  title: "Sign in · Digital Notebook",
  description: "Your calm, private place for tasks, notes, and email context.",
};

export default function LoginPage() {
  return (
    <main className="login-shell">
      <section className="login-story" aria-label="Product introduction">
        <Link href="/login" className="login-brand">
          <span className="brand-mark">d</span>
          <span>Digital Notebook</span>
        </Link>
        <div className="story-copy">
          <span className="eyebrow">Your day, gathered thoughtfully</span>
          <h1>Make space for what matters.</h1>
          <p>
            Tasks, notes, calendar plans and important email context—together
            in one quiet, focused workspace.
          </p>
          <div className="story-note">
            <span className="story-check">✓</span>
            <div>
              <strong>Private by design</strong>
              <span>Your notebook is only visible after you sign in.</span>
            </div>
          </div>
        </div>
        <p className="login-quote">“A clear day begins with a clear page.”</p>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <div className="mobile-login-brand">
            <span className="brand-mark">d</span>
            <span>Digital Notebook</span>
          </div>
          <span className="eyebrow">Welcome back</span>
          <h2>Sign in to your notebook</h2>
          <p className="muted">Pick up exactly where you left off.</p>

          <Link className="google-button" href={chatGPTSignInPath("/")}>
            <span className="google-g">G</span>
            Continue with Google
          </Link>

          <div className="login-divider"><span>or use email</span></div>

          <form action={chatGPTSignInPath("/")}>
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" required />
            <div className="login-options">
              <label className="remember"><input type="checkbox" defaultChecked /> Remember me</label>
              <Link href={chatGPTSignInPath("/")}>Forgot password?</Link>
            </div>
            <button className="primary-button full" type="submit">Sign in</button>
          </form>

          <p className="login-footnote">
            Protected sign-in keeps your notes and linked mail private.
          </p>
        </div>
      </section>
    </main>
  );
}
