import {
  Bell,
  Camera,
  Check,
  ChevronRight,
  Lock,
  Play,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";

const palettes = {
  Purple: "#6538f5",
  Charcoal: "#292a30",
  Orange: "#ed6a2c",
  Red: "#df4653",
};
const fonts = ["Geist", "Figtree", "DM Sans", "Urbanist"];

export default function WebsitePreview() {
  const [color, setColor] = useState<keyof typeof palettes>("Purple");
  const [font, setFont] = useState("Geist");
  const [activeFeed, setActiveFeed] = useState("All");
  const [saved, setSaved] = useState(false);
  const navigate = useNavigate();
  const name = sessionStorage.getItem("creator-name") || "Aanya Kapoor";
  const username = sessionStorage.getItem("creator-username") || "aanya";
  const photo = sessionStorage.getItem("creator-photo") || "";
  const accent = palettes[color];

  return (
    <main
      className="website-builder"
      style={
        { "--creator-accent": accent, fontFamily: font } as React.CSSProperties
      }
    >
      <header className="builder-top">
        <div>
          <strong>Here's your website</strong>
          <p>
            Preview and customize the look — you can always change this later.
          </p>
        </div>
        <span>creators.app/{username}</span>
      </header>
      <div className="builder-layout">
        <section className="creator-preview">
          <nav className="creator-nav">
            <span className="creator-url">creators.app/{username}</span>
            <div>
              <button>Home</button>
              <button>Exclusive</button>
            </div>
            <div>
              <button>Join</button>
              <button>Log In</button>
            </div>
          </nav>
          <div className="creator-site-grid">
            <aside className="creator-profile-column">
              <div className="creator-cover-image">
                <Camera size={18} />
                <span>Cover photo</span>
              </div>
              <div className="creator-profile-avatar">
                {photo ? <img src={photo} alt={name} /> : name.charAt(0)}
              </div>
              <h2>{name}</h2>
              <p className="creator-bio">
                Yoga teacher &amp; wellness coach · slow living advocate.
                Sharing what’s helping me build a life that feels good, one
                mindful step at a time.
              </p>
              <div className="creator-profile-actions">
                <Button size="small" variant="purple">
                  Send Enquiry
                </Button>
                <Button size="small" variant="secondary">
                  Connect
                </Button>
              </div>
              <h3 className="preview-section-label">Highlights</h3>
              <div className="highlight-list">
                {["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"].map(
                  (item, i) => (
                    <div key={item}>
                      <span
                        style={{ background: `${accent}18`, color: accent }}
                      >
                        {["✦", "◒", "▧", "Q", "⌁", "✳"][i]}
                      </span>
                      <small>{item}</small>
                    </div>
                  ),
                )}
              </div>
            </aside>
            <section className="creator-feed-column">
              <div className="feed-filters">
                {["All", "Members Only", "Public"].map((item) => (
                  <button
                    key={item}
                    className={activeFeed === item ? "active" : ""}
                    onClick={() => setActiveFeed(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <article className="feed-post">
                <div className="feed-post-meta">
                  <b>Pinned</b>
                  <span>1h ago</span>
                </div>
                <h3>Sunday market haul + what's in my studio bag this week</h3>
                <p>
                  Three things I wish someone told me before my first year of
                  teaching yoga: your body will not look like your students’
                  bodies, rest is a practice not a reward, and the little
                  rituals matter.
                </p>
                <button className="feed-more">see more</button>
              </article>
              <article className="feed-post">
                <div className="feed-post-meta">
                  <span>5h ago</span>
                  <span>Public</span>
                </div>
                <h3>Studio shoot</h3>
                <p>Quick tip: reset your breath before a hard set.</p>
                <div className="post-media-placeholder">
                  <Play size={20} />
                </div>
              </article>
              <article className="feed-post">
                <div className="feed-post-meta">
                  <span>18h ago</span>
                  <span>
                    Members only <Lock size={11} />
                  </span>
                </div>
                <h3>A slower start to the morning</h3>
                <p>A few small things that made this week feel lighter.</p>
              </article>
            </section>
            <aside className="creator-discovery-column">
              <article className="event-card">
                <span className="event-kicker">UPCOMING EVENT</span>
                <div className="event-art">
                  <span>✦</span>
                </div>
                <h3>Live Q&amp;A: Building a Slow Morning Routine</h3>
                <p>Sun, Aug 24 · 7:00 PM</p>
                <button style={{ background: accent }}>
                  <Bell size={12} /> Set Reminder
                </button>
              </article>
              <div className="subscription-heading">
                <b>Subscriptions</b>
                <button>
                  View all <ChevronRight size={12} />
                </button>
              </div>
              <article className="subscription-card">
                <span className="subscription-icon">✦</span>
                <div>
                  <b>Community</b>
                  <p>₹199 /mo</p>
                  <small>Community posts &amp; Lives</small>
                </div>
                <button style={{ color: accent }}>Subscribe</button>
              </article>
              <article className="subscription-card">
                <span className="subscription-icon">✧</span>
                <div>
                  <b>Inner Circle</b>
                  <p>₹599 /mo</p>
                  <small>Everything + 1:1 access</small>
                </div>
                <button style={{ color: accent }}>Subscribe</button>
              </article>
            </aside>
          </div>
        </section>

        <aside className="builder-controls">
          <section className="builder-panel">
            <h2>Make it yours</h2>
            <p>Pick a look for your site. You can change this anytime.</p>
            <h3>Color</h3>
            <div className="swatches">
              {Object.entries(palettes).map(([label, value]) => (
                <button
                  key={label}
                  className={color === label ? "selected" : ""}
                  onClick={() => {
                    setColor(label as keyof typeof palettes);
                    setSaved(false);
                  }}
                >
                  <i style={{ background: value }} />
                  {label}
                </button>
              ))}
            </div>
            <h3>Font</h3>
            {fonts.map((item) => (
              <button
                key={item}
                className={`font-choice ${font === item ? "selected" : ""}`}
                onClick={() => {
                  setFont(item);
                  setSaved(false);
                }}
              >
                Aa {item}
              </button>
            ))}
            <div className="builder-benefits">
              <p>
                <Lock size={12} /> Post exclusive content for your subscribers
              </p>
              <p>
                <Lock size={12} /> Sell memberships &amp; one-off unlocks
              </p>
              <p>
                <Send size={12} /> Replace every other bio link with this one
              </p>
            </div>
          </section>
        </aside>
      </div>
      <div className="website-footer-actions">
        <Button
          onClick={() => {
            sessionStorage.setItem("creator-site-color", color);
            sessionStorage.setItem("creator-site-font", font);
            setSaved(true);
            navigate("/dashboard/bookings");
          }}
        >
          {saved ? (
            <>
              <Check size={14} /> Saved
            </>
          ) : (
            "Complete Building the Website"
          )}
        </Button>
        <button
          className="text-link"
          onClick={() => navigate("/dashboard/bookings")}
        >
          Skip to Dashboard
        </button>
      </div>
    </main>
  );
}
