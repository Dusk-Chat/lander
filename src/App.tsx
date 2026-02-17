import { useEffect, useState } from "react";
import {
  Shield,
  Fingerprint,
  Users,
  MessageSquare,
  Mic,
  Globe,
  Github,
  Download,
  UserPlus,
  MessageCircle,
  Twitter,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "No Central Servers. Ever.",
    desc: "Messages go straight from you to them. No central server can and will ever read your data.",
  },
  {
    icon: Fingerprint,
    title: "You Are Your Keys",
    desc: "No email? No phone number? No problem. Your Dusk Key is your identity. Uniquely made and verified by you. Easy as that.",
  },
  {
    icon: Users,
    title: "Communities That You Control",
    desc: "Have servers, voice, video and text channels, roles, and more. All from your own machine, fully end-to-end encrypted. Yes, yours!",
  },
  {
    icon: MessageSquare,
    title: "DMs That Stay Direct",
    desc: "End-to-end encrypted (have we mentioned that enough yet?) and peer-to-peer. Not even we can read them.",
  },
  {
    icon: Mic,
    title: "Voice Chat That Doesn't Suck",
    desc: "WebRTC voice chat, routed directly between peers, still end-to-end encrypted.",
  },
  {
    icon: Globe,
    title: "Built on Free and Open Source Software",
    desc: "We <3 FOSS. And you should too. Because we are free software, built on free software. And thats how it should be.",
  },
];

/* ─── App ─── */

export function App() {
  return (
    <>
      <div className="page">
        <nav className="topbar">
          <a href="#" className="topbar-logo">
            <img src="/crescent-moon.svg" alt="Dusk" />
            <span>Dusk Chat</span>
          </a>
          <ul className="topbar-links">
            <li>
              <a href="#features">[Features]</a>
            </li>
            <li>
              <a href="#terminal">[How It Works]</a>
            </li>
            <li>
              <a
                href="https://git.clxud.dev/duskchat"
                target="_blank"
                rel="noopener noreferrer"
              >
                [Repo]
              </a>
            </li>
          </ul>
        </nav>

        <section className="hero">
          <img className="hero-moon" src="/crescent-moon.svg" alt="" />
          <h1 className="hero-title">
            The <span className="accent">peer-to-peer</span> chat platform for
            the <span className="accent">masses.</span>
          </h1>
          <p className="hero-desc">
            Dusk Chat is the first chat platform of its kind that by default is{" "}
            <span className="accent">encrypted, peer-to-peer, </span>
            and <span className="accent">yours to run.</span> You have control
            again.
          </p>

          <div className="hero-buttons">
            <a
              href="https://git.clxud.dev/duskchat"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-orange"
            >
              <Github size={14} /> Visit Repo
            </a>
            <a href="#features" className="btn btn-ghost">
              Learn More
            </a>
          </div>
        </section>

        <hr className="hr-fancy" data-content="* * *" />

        <section id="features">
          <p className="section-header">// Features</p>
          <h2 className="section-title">What You Actually Get</h2>
          <p className="section-desc">
            All the features, none of the surveillance.
          </p>

          <ul className="features-list">
            {features.map((f) => (
              <li className="feature-item" key={f.title}>
                <div className="icon">
                  <f.icon size={28} />
                </div>
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <hr className="hr-fancy" data-content="* * *" />

        {/* How It Works */}
        <section id="terminal">
          <p className="section-header">// How It Works</p>
          <h2 className="section-title">Three Steps. That's It.</h2>
          <p className="section-desc">
            No account. No sign-up. No terms of service. Just install and go.
          </p>

          <ul className="features-list">
            <li className="feature-item">
              <div className="icon">
                <Download size={28} />
              </div>
              <div>
                <h3>1. Download Dusk</h3>
                <p>
                  Grab the app for your platform. Windows, Mac, or Linux? We got
                  you. One install, no dependencies.
                </p>
              </div>
            </li>
            <li className="feature-item">
              <div className="icon">
                <UserPlus size={28} />
              </div>
              <div>
                <h3>2. Create Your Identity</h3>
                <p>
                  Once you launch the app for the first time, you'll be prompted
                  to create your identity following verification. You will get
                  assigned a random keypair and a peer ID. This is your Dusk
                  Identity, and it's all you need to start.
                </p>
              </div>
            </li>
            <li className="feature-item">
              <div className="icon">
                <MessageCircle size={28} />
              </div>
              <div>
                <h3>3. Start Talking</h3>
                <p>
                  After you create your identity, you can start chatting right
                  away. You'll be connected to the Dusk Chat network through a
                  decentralized peer-to-peer protocol. Find friends, join
                  communities, and start chatting. It's that simple.
                </p>
              </div>
            </li>
          </ul>
        </section>

        <hr className="hr-fancy" data-content="* * *" />

        <div className="cta-box">
          <h2 className="section-title">We're still cooking btw</h2>
          <p className="section-desc">
            We're hard at work putting the finishing touches on Dusk Chat. Visit
            our repository to see our progress, or follow us on Twitter for
            updates and sneak peeks.
          </p>
          <div className="hero-buttons">
            <a
              href="https://git.clxud.dev/duskchat"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-orange"
            >
              <Github size={14} /> Visit Repo
            </a>
            <a
              href="https://x.com/duskchatapp"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Twitter size={14} /> Follow on Twitter
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="footer">
          {/* icon */}
          <img src="/crescent-moon.svg" alt="Dusk" className="footer-icon" />

          <div>
            &copy; {new Date().getFullYear()} Dusk Chat. All rights reserved.
            <br />
            <a
              href="https://git.clxud.dev/duskchat"
              target="_blank"
              rel="noopener noreferrer"
            >
              Repo
            </a>
            {" | "}
            <a
              href="https://x.com/duskchatapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
            {" | "}
            <a
              href="https://duskchat.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              duskchat.app
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
