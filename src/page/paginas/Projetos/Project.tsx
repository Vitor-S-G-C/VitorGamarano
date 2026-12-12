import { Box, Typography } from "@mui/material";
import LaunchRoundedIcon from "@mui/icons-material/LaunchRounded";
import { ProjetosData } from "../../../componentes/Componentes";
import { FaGithub } from "react-icons/fa";
import { useLanguage } from "../../../contexts/LanguageContext";

export default function Projetos() {
  const { t } = useLanguage();
  const featuredProjects = ProjetosData.slice(0, 3).map((project) => {
    const youtubeId = project.video?.match(/(?:embed\/|watch\?v=)([\w-]{11})/)?.[1];

    return {
      ...project,
      thumbnail: youtubeId
        ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`
        : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    };
  });

  return (
    <Box
      id="projetos"
      sx={{
        py: { xs: 1, md: 2 },
        borderTop: "1px solid var(--panel-border)",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 1,
          mb: 2.5,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ color: "var(--text-main)", fontWeight: 800, fontFamily: "var(--font-display)" }}>
            {t("projetos.heading")}
          </Typography>
          <Typography sx={{ mt: 0.8, color: "var(--text-muted)" }}>
            {t("projetos.subheading")}
          </Typography>
        </Box>
        <Box
          component="a"
          href="https://github.com/Vitor-S-G-C?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: "var(--brand)", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 0.7 }}
        >
          Ver todos os projetos
          <LaunchRoundedIcon sx={{ fontSize: 18 }} />
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", xl: "repeat(3, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        {featuredProjects.map((project) => (
          <Box
            key={project.name}
            sx={{
              height: "100%",
              overflow: "hidden",
              borderRadius: 0,
            }}
          >
            <Box
              component="img"
              src={project.thumbnail}
              alt={project.name}
              sx={{ width: "100%", height: 220, objectFit: "cover", display: "block", borderRadius: 2.5, transition: "transform 220ms ease", "&:hover": { transform: "scale(1.015)" } }}
            />
            <Box sx={{ pt: 2 }}>
              <Typography sx={{ color: "var(--text-main)", fontWeight: 700, fontSize: "1.08rem", fontFamily: "var(--font-display)" }}>
                {project.name}
              </Typography>
              <Typography sx={{ color: "var(--text-muted)", mt: 1, minHeight: 72, lineHeight: 1.65, fontSize: "0.92rem" }}>
                {project.description}
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", mt: 1.5, color: "var(--text-muted)" }}>
                {project.techs?.slice(0, 4).map((tech, index) => (
                  <Typography key={`${project.name}-${tech.name}`} component="span" sx={{ fontSize: "0.76rem" }}>
                    {tech.name}{index < Math.min(project.techs?.length ?? 0, 4) - 1 ? " · " : ""}
                  </Typography>
                ))}
              </Box>
              <Box sx={{ display: "flex", gap: 2, mt: 2, flexWrap: "wrap" }}>
                <Box
                  component="a"
                  href={project.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#62a3ff", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 0.6 }}
                >
                  {t("projetos.projectLink")}
                  <LaunchRoundedIcon sx={{ fontSize: 16 }} />
                </Box>
                <Box
                  component="a"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ color: "#62a3ff", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 0.6 }}
                >
                  {t("projetos.github")}
                  <FaGithub size={15} />
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
