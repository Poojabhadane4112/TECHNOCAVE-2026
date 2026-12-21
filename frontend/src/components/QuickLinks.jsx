import { Link } from "react-router-dom";
import { UserRound, FolderPlus, Sparkles, FileText } from "lucide-react";

function QuickLinks() {
  const links = [
    {
      title: "Update Profile",
      description: "Keep your information current",
      icon: UserRound,
      to: "/profile",
    },
    {
      title: "Add Project",
      description: "Showcase your work",
      icon: FolderPlus,
      to: "/projects",
    },
    {
      title: "Explore Insights",
      description: "Get personalized recommendations",
      icon: Sparkles,
      to: "/insights",
    },
    {
      title: "Download Report",
      description: "Generate your profile report",
      icon: FileText,
      to: "/reports",
    },
  ];

  return (
    <div className="dashboard-card quick-links-card">
      <div className="card-heading">
        <div>
          <h2>Quick Links</h2>
          <p>Jump directly to important areas</p>
        </div>
      </div>

      <div className="quick-links-grid">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link className="quick-link" key={link.title} to={link.to}>
              <div className="quick-link-icon">
                <Icon size={20} />
              </div>

              <div>
                <strong>{link.title}</strong>
                <span>{link.description}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default QuickLinks;
