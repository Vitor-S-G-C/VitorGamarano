import { useEffect, useState } from "react";
import {
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { DownloadCurriculo } from "../componentes/DownloadCurriculo";
import { useLanguage } from "../contexts/LanguageContext";

const navIds = ["home", "tecnologias", "projetos", "experiencia", "contato"];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { label: t("nav.inicio"), id: "home" },
    { label: t("nav.habilidades"), id: "tecnologias" },
    { label: t("nav.projetos"), id: "projetos" },
    { label: t("nav.experiencia"), id: "experiencia" },
    { label: t("nav.contato"), id: "contato" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let current = "home";
      navIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 140) current = id;
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <Box
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 1200,
        px: { xs: 1.5, md: 3 },
        py: 1.25,
        background: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--panel-border)",
      }}
    >
      <Box
        sx={{
          maxWidth: 1280,
          mx: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, minWidth: 0 }}>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 800, color: "var(--text-main)", lineHeight: 1.1 }}>Vitor Gamarano</Typography>
            <Typography variant="caption" sx={{ color: "var(--text-muted)", display: { xs: "none", sm: "block" } }}>{t("header.role")}</Typography>
          </Box>
        </Box>

        <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center", gap: 0.4 }}>
          {navItems.map((item) => (
            <Button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              sx={{
                color: activeSection === item.id ? "var(--brand)" : "var(--text-muted)",
                textTransform: "none",
                fontWeight: activeSection === item.id ? 800 : 600,
                borderRadius: 2,
                px: 1.4,
                "&:hover": { bgcolor: "#eff6ff", color: "var(--brand)" },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>

        <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.8 }}>
          <Button size="small" variant={language === "pt" ? "contained" : "outlined"} onClick={() => setLanguage("pt")}>PT</Button>
          <Button size="small" variant={language === "en" ? "contained" : "outlined"} onClick={() => setLanguage("en")}>EN</Button>
          <IconButton component="a" href="https://github.com/Vitor-S-G-C" target="_blank" rel="noopener noreferrer" aria-label="GitHub" sx={{ color: "var(--text-muted)" }}><FaGithub size={18} /></IconButton>
          <IconButton component="a" href="https://www.linkedin.com/in/vitor-gamarano/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" sx={{ color: "var(--text-muted)" }}><FaLinkedin size={18} /></IconButton>
          <DownloadCurriculo />
        </Box>

        <IconButton aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen((open) => !open)} sx={{ display: { xs: "inline-flex", lg: "none" }, color: "var(--text-main)" }}>
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </IconButton>
      </Box>

      {menuOpen && (
        <Box sx={{ display: { xs: "block", lg: "none" }, maxWidth: 1280, mx: "auto", pt: 1 }}>
          <List component="nav" aria-label="Menu de navegação principal" sx={{ bgcolor: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: 2, p: 0.5 }}>
            {navItems.map((item) => (
              <ListItem key={item.id} disablePadding>
                <ListItemButton selected={activeSection === item.id} onClick={() => scrollToSection(item.id)} sx={{ borderRadius: 1.5 }}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
            <Box sx={{ display: "flex", gap: 1, p: 1 }}>
              <Button size="small" variant={language === "pt" ? "contained" : "outlined"} onClick={() => setLanguage("pt")}>PT</Button>
              <Button size="small" variant={language === "en" ? "contained" : "outlined"} onClick={() => setLanguage("en")}>EN</Button>
              <DownloadCurriculo />
            </Box>
          </List>
        </Box>
      )}
    </Box>
  );
}
