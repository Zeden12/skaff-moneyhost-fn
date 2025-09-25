import { Youtube, Instagram, X, Facebook, Linkedin } from "lucide-react";

const iconHoverColors = {
  youtube: "#ef4444", // red-500
  instagram: "#ec4899", // pink-500
  x: "#60a5fa", // blue-400
  facebook: "#3b82f6", // blue-500
  linkedin: "#0a66c2", // LinkedIn blue
};

const Footer = () => (
  <footer
    style={{
      width: "100%",
      background: "#0f172a",
      borderTop: "1px solid #1e293b",
      marginTop: 32,
    }}
  >
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "0 24px",
        height: 48,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 10,
      }}
    >
      <div
        style={{
          color: "#fff",
          fontWeight: 700,
          fontSize: 16,
          letterSpacing: 1,
        }}
      >
        SKAFF MONEY HOST
      </div>
      <div style={{ color: "#94a3b8", fontSize: 12 }}>
        © SKAFF MONEY HOST – 2025
      </div>
      <div style={{ display: "flex", alignItems: "center", columnGap: 12 }}>
        <a
          href="#"
          style={{ color: "#94a3b8", transition: "color 0.2s" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.color = iconHoverColors.youtube)
          }
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <Youtube style={{ width: 18, height: 18 }} />
        </a>
        <a
          href="#"
          style={{ color: "#94a3b8", transition: "color 0.2s" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.color = iconHoverColors.instagram)
          }
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <Instagram style={{ width: 18, height: 18 }} />
        </a>
        <a
          href="#"
          style={{ color: "#94a3b8", transition: "color 0.2s" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.color = iconHoverColors.facebook)
          }
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <Facebook style={{ width: 18, height: 18 }} />
        </a>
        <a
          href="#"
          style={{ color: "#94a3b8", transition: "color 0.2s" }}
          onMouseOver={(e) =>
            (e.currentTarget.style.color = iconHoverColors.linkedin)
          }
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <Linkedin style={{ width: 18, height: 18 }} />
        </a>
        <a
          href="#"
          style={{ color: "#94a3b8", transition: "color 0.2s" }}
          onMouseOver={(e) => (e.currentTarget.style.color = iconHoverColors.x)}
          onMouseOut={(e) => (e.currentTarget.style.color = "#94a3b8")}
        >
          <X style={{ width: 18, height: 18 }} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
