import { Container, Box } from "@mui/material";
import Navbar from "../navabar/Navbar";
import Hero from "./paginas/About";
import Tecnologias from "./paginas/Tecnologias";
import Experiencia from "./paginas/Experiencia";
import Projetos from "./paginas/Projetos/Project";
import RedesSociais from "./paginas/social/RedesSociais";
// import Certificados from "./paginas/conquistas/Certificado";

const Home = () => {
  return (
    <Container
      component="main"
      maxWidth={false}
      disableGutters
      sx={{
        minHeight: "100vh",
        background: "var(--bg-base)",
        position: "relative",
      }}
    >
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
          px: { xs: 2.5, md: 5 },
          py: { xs: 4, md: 7 },
        }}
      >
        <Box
          sx={{
            maxWidth: 1160,
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            gap: { xs: 8, md: 12 },
          }}
        >
          <section id="home">
            <Hero />
          </section>
          <section id="tecnologias">
            <Tecnologias />
          </section>
          <section id="projetos">
            <Projetos />
          </section>
          <section id="experiencia">
            <Experiencia />
          </section>
          {/* <section id="certificados">
            <Certificados />
          </section> */}
          <section id="contato">
            <RedesSociais />
          </section>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;
