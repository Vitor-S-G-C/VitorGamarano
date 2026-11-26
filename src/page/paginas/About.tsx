import { Box, Button, Chip, Paper, Typography } from "@mui/material";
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
    <Paper
      id="hero"
      elevation={0}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "1.25fr 0.75fr" },
        gap: { xs: 3, md: 5 },
        alignItems: "center",
        p: { xs: 2.5, md: 5 },
        bgcolor: "var(--panel-bg)",
        color: "var(--text-main)",
        borderRadius: 3,
        border: "1px solid var(--panel-border)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      <Box>
        <Typography sx={{ color: "var(--brand)", fontWeight: 800, mb: 1 }}>{t("hero.greeting")}</Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: "2.5rem", md: "4.4rem" }, lineHeight: 1, mb: 1.5, letterSpacing: "-0.05em", fontFamily: "var(--font-display)", fontWeight: 800 }}>
          Vitor <Box component="span" sx={{ color: "var(--brand)" }}>Gamarano</Box>
        </Typography>
        <Typography variant="h5" sx={{ color: "var(--text-main)", fontWeight: 700, fontSize: { xs: "1.1rem", md: "1.4rem" }, mb: 2 }}>{t("hero.title")}</Typography>
        <Typography sx={{ color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 650 }}>{t("hero.description")}</Typography>
        <Typography sx={{ color: "var(--brand)", fontWeight: 700, lineHeight: 1.6, maxWidth: 650, mt: 1.2 }}>
          {t("hero.adminHighlight")}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
          <Button href="#projetos" variant="contained" startIcon={<LaunchRoundedIcon />} sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700 }}>{t("hero.buttonProjects")}</Button>
          <Button href="#contato" variant="outlined" startIcon={<MailOutlineRoundedIcon />} sx={{ borderRadius: 2, textTransform: "none", fontWeight: 700, color: "var(--brand)", borderColor: "#bfdbfe" }}>{t("hero.buttonContact")}</Button>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mt: 3 }}>
          {stackHighlights.map((tech) => (
            <Chip key={tech.label} icon={tech.icon} label={tech.label} sx={{ color: "var(--text-main)", bgcolor: "var(--chip-bg)", border: "1px solid var(--card-border)", "& .MuiChip-icon": { color: "var(--brand)" } }} />
          ))}
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box sx={{ p: 1, borderRadius: "50%", border: "1px solid #dbeafe", bgcolor: "#eff6ff" }}>
          <Box component="img" src={Avatar} alt="Foto de Vitor Gamarano" sx={{ display: "block", width: { xs: 180, md: 240 }, height: { xs: 180, md: 240 }, objectFit: "cover", borderRadius: "50%" }} />
        </Box>
      </Box>
    </Paper>
  );
}
