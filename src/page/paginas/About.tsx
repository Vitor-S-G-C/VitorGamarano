import { Box, Button, Tooltip, Typography } from "@mui/material";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import MailOutlineRoundedIcon from "@mui/icons-material/MailOutlineRounded";
import { FaDatabase, FaCode } from "react-icons/fa";
import { SiDotnet, SiGithub, SiReact, SiTypescript } from "react-icons/si";
import { useLanguage } from "../../contexts/LanguageContext";
import Avatar from "../../assets/Avatar.png";

export default function Hero() {
  const { t } = useLanguage();
  const stackHighlights = [
    { icon: <SiDotnet />, label: "ASP.NET Core" },
    { icon: <FaDatabase />, label: "SQL Server" },
    { icon: <SiReact />, label: "React" },
    { icon: <SiTypescript />, label: "TypeScript" },
    { icon: <FaCode />, label: "C#" },
    { icon: <SiGithub />, label: "Git" },
  ];

  return (
    <Box
      id="hero"
      sx={{
        minHeight: { md: "min(72vh, 680px)" },
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.2fr 0.8fr" },
        gap: { xs: 5, md: 8 },
        alignItems: "center",
        color: "var(--text-main)",
      }}
    >
      <Box sx={{ py: { md: 5 } }}>
        <Typography sx={{ color: "var(--brand)", fontWeight: 800, mb: 2, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "0.78rem" }}>
          {t("hero.greeting")}
        </Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: "3.25rem", sm: "4.2rem", md: "5.7rem" }, lineHeight: 0.98, mb: 2.5, letterSpacing: "-0.075em", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          Vitor<br /><Box component="span" sx={{ color: "var(--brand)" }}>Gamarano</Box>
        </Typography>
        <Typography variant="h5" sx={{ color: "var(--text-main)", fontWeight: 600, fontSize: { xs: "1.05rem", md: "1.3rem" }, mb: 2.5 }}>{t("hero.title")}</Typography>
        <Typography sx={{ color: "var(--text-muted)", lineHeight: 1.9, maxWidth: 620, fontSize: { xs: "0.98rem", md: "1.05rem" } }}>{t("hero.description")}</Typography>
        <Typography sx={{ color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 620, mt: 1.5, fontSize: "0.94rem" }}>
          {t("hero.adminHighlight")}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 3.5 }}>
          <Button href="#projetos" variant="contained" endIcon={<LaunchRoundedIcon />} sx={{ borderRadius: 1.5, textTransform: "none", fontWeight: 700, px: 2.2, py: 1.1, boxShadow: "none", transition: "background-color 180ms ease, transform 180ms ease", "&:hover": { bgcolor: "#1749b8", boxShadow: "none", transform: "translateY(-2px)" } }}>{t("hero.buttonProjects")}</Button>
          <Button href="#contato" variant="text" startIcon={<MailOutlineRoundedIcon />} sx={{ borderRadius: 1.5, textTransform: "none", fontWeight: 700, color: "var(--text-main)", px: 1.5, "&:hover": { bgcolor: "rgba(23, 26, 32, 0.05)" } }}>{t("hero.buttonContact")}</Button>
        </Box>
        <Box aria-label="Tecnologias principais" sx={{ display: "flex", alignItems: "center", gap: { xs: 2, sm: 2.5 }, mt: 4, color: "#747a84" }}>
          {stackHighlights.map((tech) => (
            <Tooltip key={tech.label} title={tech.label} arrow>
              <Box component="span" aria-label={tech.label} role="img" sx={{ display: "inline-flex", fontSize: 21, transition: "color 180ms ease, transform 180ms ease", "&:hover": { color: "var(--brand)", transform: "translateY(-3px)" } }}>
                {tech.icon}
              </Box>
            </Tooltip>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: { xs: "flex-start", md: "flex-end" }, alignItems: "center" }}>
        <Box sx={{ position: "relative", width: { xs: "min(82%, 340px)", md: "min(100%, 400px)" }, mr: { xs: 0, md: 2 }, "&::after": { content: '""', position: "absolute", zIndex: 0, right: -16, bottom: -16, width: "72%", height: "72%", bgcolor: "#e8e4da", borderRadius: "20px" } }}>
          <Box component="img" src={Avatar} alt="Foto de Vitor Gamarano" sx={{ position: "relative", zIndex: 1, display: "block", width: "100%", aspectRatio: "0.9", objectFit: "cover", borderRadius: "20px", filter: "saturate(0.82)" }} />
        </Box>
      </Box>
    </Box>
  );
}
