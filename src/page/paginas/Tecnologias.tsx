import { Box, Tooltip, Typography } from "@mui/material";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import { FaAndroid } from "react-icons/fa";
import { imgData } from "../../componentes/Componentes";
import { useLanguage } from "../../contexts/LanguageContext";

export default function Tecnologias() {
  const { t } = useLanguage();
  const stackAtual = [
    { ...imgData.csharp, name: "C#" },
    { ...imgData.aspnetcore, name: "ASP.NET" },
    { ...imgData.SqlServer, name: "SQL Server" },
    { ...imgData.html5, name: "HTML" },
    { ...imgData.css3, name: "CSS" },
    { ...imgData.javascript, name: "JavaScript" },
    { ...imgData.bootstrap, name: "Bootstrap" },
    { ...imgData.git, name: "Git" },
    { ...imgData.github, name: "GitHub" },
    { ...imgData.java, name: "Java" },
    { ...imgData.react, name: "React" },
    { name: "Android Studio", tema: "#84cc16", icon: FaAndroid },
  ].filter(Boolean);

  return (
    <Box
      sx={{
        py: { xs: 1, md: 2 },
        borderTop: "1px solid var(--panel-border)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          justifyContent: "space-between",
          gap: 2,
          alignItems: { xs: "flex-start", lg: "center" },
          mb: 2.5,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{ color: "var(--text-main)", fontWeight: 800, fontFamily: "var(--font-display)" }}
          >
            {t("tecnologias.heading")}
          </Typography>
          <Typography sx={{ mt: 0.8, color: "var(--text-muted)", maxWidth: 680 }}>
            {t("tecnologias.subheading")}
          </Typography>
        </Box>
        <Box
          component="a"
          href="#projetos"
          sx={{
            color: "var(--brand)",
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
            gap: 0.6,
          }}
        >
          {t("tecnologias.link")}
          <LaunchRoundedIcon sx={{ fontSize: 18 }} />
        </Box>
      </Box>

      <Box>
        <Typography sx={{ color: "var(--text-main)", fontWeight: 700, mb: 1.1, fontSize: "0.95rem" }}>
          {t("tecnologias.current")}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: { xs: 2.5, md: 3.5 }, mt: 2 }}>
          {stackAtual.map((tech) => {
            const Icon = tech.icon;

            return Icon ? (
              <Tooltip key={`atual-${tech.name}`} title={tech.name} arrow>
                <Box component="span" role="img" aria-label={tech.name} sx={{ display: "inline-flex", color: "#747a84", fontSize: 27, transition: "color 180ms ease, transform 180ms ease", "&:hover": { color: tech.tema || "var(--brand)", transform: "translateY(-3px)" } }}>
                  <Icon />
                </Box>
              </Tooltip>
            ) : null;
          })}
        </Box>
      </Box>
    </Box>
  );
}
