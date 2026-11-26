import { Box, Typography } from "@mui/material";
import { FaInstagram, FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";
import { useLanguage } from "../../../contexts/LanguageContext";

export default function RedesSociais() {
  const { t } = useLanguage();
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
      id="contato"
      sx={{
        background: "var(--panel-bg)",
        border: "1px solid var(--panel-border)",
        borderRadius: 6,
        px: { xs: 2, md: 3 },
        py: { xs: 2.5, md: 3 },
      }}
    >
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1.2fr 0.8fr" }, gap: 2, alignItems: "stretch" }}>
        <Box
          sx={{
            borderRadius: 5,
            p: { xs: 2.5, md: 3 },
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
          }}
        >
          <Typography sx={{ color: "var(--text-main)", fontWeight: 800, fontFamily: "var(--font-display)", fontSize: "1.4rem" }}>
            {t("contact.heading")}
          </Typography>
          <Typography sx={{ color: "var(--text-muted)", mt: 1.2, lineHeight: 1.8, maxWidth: 640 }}>
            {t("contact.body")}
          </Typography>
        </Box>

        <Box
          sx={{
            borderRadius: 5,
            p: { xs: 2.5, md: 3 },
            background: "var(--card-bg)",
            border: "1px solid var(--card-border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1.2,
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
                width: 64,
                height: 64,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                bgcolor: "var(--chip-bg)",
                color: "var(--text-muted)",
                border: "1px solid var(--card-border)",
                transition: "transform 0.2s ease, color 0.2s ease, border-color 0.2s ease",
                "&:hover": {
                  color: contato.color,
                  transform: "translateY(-4px)",
                  borderColor: contato.color,
                },
              }}
              aria-label={contato.label}
            >
              {contato.icon}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
