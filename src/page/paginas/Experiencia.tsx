import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  SiApachejmeter,
  SiBruno,
  SiDotnet,
  SiJavascript,
  SiPostgresql,
  SiReact,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import { useLanguage } from "../../contexts/LanguageContext";

type Language = "pt" | "en";

const experiencias = [
  {
    titulo: {
      pt: "Estagiário Administrativo e de Desenvolvimento de Sistemas",
      en: "Administrative and Systems Development Intern",
    },
    empresa: "PROCON Juiz de Fora",
    periodo: { pt: "14/08/2026 - Atual", en: "08/14/2026 - Present" },
    descricao: {
      pt: "Atuação nas rotinas administrativas do setor e participação no desenvolvimento de soluções para melhorar os procedimentos internos e a gestão documental.",
      en: "Work in administrative routines and participation in solutions that improve internal procedures and document management.",
    },
    responsabilidades: {
      pt: [
        "Atendimento presencial e telefônico ao público, prestando orientações e encaminhando demandas",
        "Organização, classificação e arquivamento de documentos e processos físicos",
        "Controle, localização e acompanhamento da movimentação de documentos",
        "Desenvolvimento de sistema interno para rastreamento de documentos e processos",
        "Identificação de necessidades operacionais e implementação de melhorias nos fluxos de trabalho",
        "Desenvolvimento com .NET 10, Vue.js, JavaScript e PostgreSQL",
        "Testes de endpoints, carga e desempenho com Bruno e Apache JMeter",
      ],
      en: [
        "In-person and telephone public service, providing guidance and forwarding requests",
        "Organization, classification and filing of physical documents and cases",
        "Control, location and tracking of document movement",
        "Development of an internal system for tracking documents and cases",
        "Identification of operational needs and implementation of workflow improvements",
        "Development with .NET 10, Vue.js, JavaScript and PostgreSQL",
        "Endpoint, load and performance testing with Bruno and Apache JMeter",
      ],
    },
    tecnologias: [
      { name: ".NET 10", icon: SiDotnet, cor: "#7c3aed" },
      { name: "Vue.js", icon: SiVuedotjs, cor: "#168a5b" },
      { name: "JavaScript", icon: SiJavascript, cor: "#a16207" },
      { name: "PostgreSQL", icon: SiPostgresql, cor: "#2563a8" },
      { name: "Bruno", icon: SiBruno, cor: "#c2410c" },
      { name: "Apache JMeter", icon: SiApachejmeter, cor: "#b91c1c" },
    ],
  },
  {
    titulo: {
      pt: "Programador Júnior - Desenvolvimento .NET",
      en: "Junior Back-end .NET Developer",
    },
    empresa: "AltPermuta",
    periodo: { pt: "12/2025 - Atual", en: "12/2025 - Present" },
    descricao: {
      pt: "Manutenção e evolução de software legado em ASP.NET Framework 4.5.2 e C#, com novas funcionalidades, integrações e melhorias operacionais.",
      en: "Maintenance and evolution of legacy software in ASP.NET Framework 4.5.2 and C#, with new features, integrations and operational improvements.",
    },
    responsabilidades: {
      pt: [
        "Manutenção e atualização de software legado em ASP.NET Framework 4.5.2 e C#",
        "Implementação de novas funcionalidades para demandas de negócio",
        "Integração com SQL Server e APIs internas",
        "Aplicação de boas práticas, SOLID e padrões de design",
        "Publicação de atualizações e correção de falhas reportadas por usuários",
      ],
      en: [
        "Maintenance and updates of legacy software using ASP.NET Framework 4.5.2 and C#",
        "Implementation of new features for business needs",
        "Integration with SQL Server and internal APIs",
        "Application of best practices, SOLID and design patterns",
        "Production releases and fixes for user-reported issues",
      ],
    },
    tecnologias: [
      { name: "C#", icon: SiDotnet, cor: "#7c3aed" },
      { name: "ASP.NET Framework", icon: SiDotnet, cor: "#7c3aed" },
      { name: "SQL Server", icon: FaDatabase, cor: "#a16207" },
      { name: "SOLID", icon: SiDotnet, cor: "#7c3aed" },
      { name: "Design Patterns", icon: SiDotnet, cor: "#7c3aed" },
      { name: "Repository Pattern", icon: SiDotnet, cor: "#7c3aed" },
      { name: "Dependency Injection", icon: SiDotnet, cor: "#7c3aed" },
      { name: "Factory Pattern", icon: SiDotnet, cor: "#7c3aed" },
      { name: "MVC", icon: SiDotnet, cor: "#7c3aed" },
      { name: "MVVM", icon: SiDotnet, cor: "#7c3aed" },
      { name: "Clean Architecture", icon: SiDotnet, cor: "#7c3aed" },
    ],
  },
  {
    titulo: { pt: "Desenvolvedor Full-Stack - Hackathons", en: "Full-Stack Developer - Hackathons" },
    empresa: "HackMeridian",
    periodo: { pt: "2025", en: "2025" },
    descricao: {
      pt: "Desenvolvimento de solução full-stack no HackMeridian, com conquista do 2º lugar na categoria principal.",
      en: "Full-stack solution developed at HackMeridian, winning 2nd place in the main category.",
    },
    responsabilidades: {
      pt: [
        "Desenvolvimento full-stack em ambiente de hackathon",
        "Integração de React, TypeScript, Python e Docker",
        "Trabalho colaborativo sob prazo reduzido",
      ],
      en: [
        "Full-stack development in a hackathon environment",
        "Integration of React, TypeScript, Python and Docker",
        "Collaborative work under a tight deadline",
      ],
    },
    tecnologias: [
      { name: "React", icon: SiReact, cor: "#2563a8" },
      { name: "TypeScript", icon: SiTypescript, cor: "#2563a8" },
      { name: "Docker", icon: SiDotnet, cor: "#2563a8" },
    ],
  },
];

const categorias = {
  pt: [
    { title: "Arquitetura", items: ["MVC", "MVVM", "Arquitetura Limpa", "DDD"] },
    { title: "Padrões de Projeto", items: ["SOLID", "Repository", "Injeção de Dependência", "Factory"] },
    { title: "Desenvolvimento", items: ["APIs REST", "Full-Stack", "Design Responsivo", "Performance"] },
    { title: "Testes e Ferramentas", items: ["Bruno", "Apache JMeter", "Git", "Docker"] },
    { title: "Sistemas Operacionais", items: ["Windows", "Linux (WSL)"] },
  ],
  en: [
    { title: "Architecture", items: ["MVC", "MVVM", "Clean Architecture", "DDD"] },
    { title: "Design Patterns", items: ["SOLID", "Repository", "Dependency Injection", "Factory"] },
    { title: "Development", items: ["REST APIs", "Full-Stack", "Responsive Design", "Performance"] },
    { title: "Testing and Tools", items: ["Bruno", "Apache JMeter", "Git", "Docker"] },
    { title: "Operating Systems", items: ["Windows", "Linux (WSL)"] },
  ],
} satisfies Record<Language, { title: string; items: string[] }[]>;

export default function Experiencia() {
  const { language, t } = useLanguage();

  return (
    <Box
      id="experiencia"
      sx={{
        py: { xs: 1, md: 2 },
        borderTop: "1px solid var(--panel-border)",
      }}
    >
      <Typography variant="h5" sx={{ color: "var(--text-main)", fontWeight: 800, mb: 0.7, fontFamily: "var(--font-display)" }}>
        {t("experiencia.heading")}
      </Typography>
      <Typography sx={{ color: "var(--text-muted)", mb: 2.5 }}>{t("experiencia.subheading")}</Typography>

      <Box>
        {experiencias.map((exp, index) => (
          <Accordion
            key={exp.empresa}
            disableGutters
            elevation={0}
            aria-labelledby={`experiencia-${index}-titulo`}
            sx={{
              bgcolor: "transparent",
              color: "var(--text-main)",
              borderBottom: "1px solid var(--panel-border)",
              "&::before": { display: "none" },
              "&.Mui-expanded": { my: 0 },
            }}
          >
            <AccordionSummary
              id={`experiencia-${index}-titulo`}
              aria-controls={`experiencia-${index}-detalhes`}
              expandIcon={<ExpandMoreRoundedIcon />}
              sx={{
                px: 0,
                py: 1,
                minHeight: 84,
                "&.Mui-expanded": { minHeight: 84 },
                "& .MuiAccordionSummary-content": { my: 1.5, alignItems: "center" },
                "& .MuiAccordionSummary-content.Mui-expanded": { my: 1.5 },
                "&:focus-visible": { outline: "2px solid var(--brand)", outlineOffset: -2 },
              }}
            >
              <Box sx={{ flex: 1, pr: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: "var(--text-main)", fontSize: { xs: "1rem", sm: "1.15rem" } }}>
                  {exp.titulo[language]}
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", columnGap: 1.5, rowGap: 0.4, mt: 0.5 }}>
                  <Typography variant="body2" sx={{ color: "var(--text-muted)" }}>{exp.empresa}</Typography>
                  <Typography variant="caption" sx={{ color: "var(--brand)", fontWeight: 800 }}>{exp.periodo[language]}</Typography>
                </Box>
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 0, pt: 0, pb: { xs: 2.5, md: 3.5 } }}>
              <Typography variant="body2" sx={{ color: "var(--text-muted)", mb: 2, lineHeight: 1.7 }}>
                {exp.descricao[language]}
              </Typography>
              <Typography variant="subtitle2" sx={{ color: "var(--brand)", fontWeight: 800, mb: 1 }}>
                {t("experiencia.activitiesTitle")}
              </Typography>
              <Box component="ul" sx={{ pl: 2, color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.7, "& li": { mb: 0.6 } }}>
                {exp.responsabilidades[language].map((item) => <li key={item}>{item}</li>)}
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", mt: 2, color: "var(--text-muted)" }}>
                {exp.tecnologias.map((tech, techIndex) => (
                  <Typography key={tech.name} component="span" sx={{ fontSize: "0.78rem" }}>
                    {tech.name}{techIndex < exp.tecnologias.length - 1 ? " · " : ""}
                  </Typography>
                ))}
              </Box>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      <Box sx={{ mt: 5, pt: 3, borderTop: "1px solid var(--panel-border)" }}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2.5, color: "var(--text-main)" }}>{t("experiencia.skillsTitle")}</Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(5, 1fr)" }, columnGap: 2.5, rowGap: 2 }}>
          {categorias[language].map((categoria) => (
            <Box key={categoria.title} sx={{ borderTop: "1px solid var(--panel-border)", pt: 1.5 }}>
              <Typography variant="subtitle2" sx={{ color: "var(--brand)", fontWeight: 800, mb: 1 }}>{categoria.title}</Typography>
              {categoria.items.map((item) => <Typography key={item} variant="body2" sx={{ color: "var(--text-muted)", mb: 0.6 }}>{item}</Typography>)}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
