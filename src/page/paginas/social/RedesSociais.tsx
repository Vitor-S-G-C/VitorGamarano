import { Box } from "@mui/material";
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function RedesSociais() {
  const contatos = [
    {
      href: "https://www.instagram.com/vitor.s.g.c/",
      icon: <FaInstagram size={24} />,
      label: "Instagram",
      color: "#E4405F",
    },
    {
      href: "https://github.com/Vitor-S-G-C",
      icon: <FaGithub size={24} />,
      label: "GitHub",
      color: "#334155",
    },
    {
      href: "https://www.linkedin.com/in/vitor-gamarano",
      icon: <FaLinkedin size={24} />,
      label: "LinkedIn",
      color: "#0A66C2",
    },
    {
      href: "mailto:vitorgamarano1@gmail.com",
      icon: <FaEnvelope size={24} />,
      label: "E-mail",
      color: "#f55e54",
    },
  ];

  return (
    <Box
      component="nav"
      aria-label="Contatos e redes sociais"
      sx={{
        py: { xs: 2, md: 3 },
        borderTop: "1px solid var(--panel-border)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 3,
        flexWrap: "wrap",
      }}
    >
          {contatos.map((contato) => (
            <Box
              key={contato.label}
              component="a"
              href={contato.href}
              target={contato.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={contato.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              sx={{
                display: "inline-flex",
                color: "var(--text-muted)",
                transition: "transform 180ms ease, color 180ms ease",
                "&:hover": {
                  color: contato.color,
                  transform: "translateY(-3px)",
                },
                "&:focus-visible": { outline: "2px solid var(--brand)", outlineOffset: 5 },
              }}
              aria-label={contato.label}
            >
              {contato.icon}
            </Box>
          ))}
    </Box>
  );
}
