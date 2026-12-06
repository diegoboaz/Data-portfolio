import { CERTIFICATIONS, EXPERIENCE, PROFILE } from "../data";

const SKILLS_PRINT = [
  {
    label: "Dados e BI",
    value:
      "Python (Pandas, NumPy), SQL Avançado, Power BI (DAX, Power Query, Modelagem Dimensional), ETL, Pipelines de Dados, Integração de APIs, Dashboards e KPIs, Qualidade de Dados",
  },
  {
    label: "Bancos de dados",
    value: "PostgreSQL, MySQL, MariaDB, SQL Server, modelagem relacional e dimensional",
  },
  {
    label: "Infraestrutura e DevOps",
    value:
      "Docker, Linux, Bash Script, Windows Server, Active Directory, Zabbix, Git/GitLab, CI/CD, ITIL, SLA",
  },
  {
    label: "Desenvolvimento",
    value: "PHP, Laravel, Vue.js, ASP.NET, C#, TypeScript/React",
  },
  {
    label: "Metodologias",
    value:
      "Scrum, Metodologias Ágeis, Análise de Causa Raiz (RCA), Documentação Técnica, Treinamento de Usuários",
  },
];

export default function CVPrint() {
  return (
    <div className="cv-print">
      <header style={{ borderBottom: "2px solid #142a20", paddingBottom: "4mm" }}>
        <h1>Diego Boaz</h1>
        <p style={{ margin: "1.5mm 0 0", fontSize: "10.5pt", fontWeight: 600 }}>
          Engenheiro de Software e Dados · Analista de Dados / BI
        </p>
        <p className="cv-muted" style={{ margin: "1mm 0 0", fontSize: "9pt" }}>
          Python · SQL · Power BI · ETL
        </p>
        <p style={{ margin: "2.5mm 0 0", fontSize: "8.8pt" }}>
          São Paulo, SP · {PROFILE.phone} · {PROFILE.email}
          <br />
          linkedin.com/in/diegoboaz · github.com/diegoboaz · portfolio-diegoboaz.vercel.app
        </p>
      </header>

      <h2>Resumo Profissional</h2>
      <p style={{ margin: 0 }}>
        Engenheiro de Software com mais de 5 anos de experiência em Engenharia de Dados, Business
        Intelligence, Infraestrutura e Desenvolvimento de Sistemas. Atuação em ETL, modelagem
        dimensional, dashboards executivos em Power BI, automação com Python e Bash e sustentação de
        ambientes críticos (Windows Server, Linux, Docker). Histórico de implantação de sistemas em
        larga escala (132 unidades), redução de 30% no downtime e automação de 100% de rotinas
        manuais. Perfil analítico, orientado a resultados e à tomada de decisão baseada em dados.
        Residente em São Paulo, SP.
      </p>

      <h2>Competências Técnicas</h2>
      <div>
        {SKILLS_PRINT.map((skill) => (
          <p key={skill.label} style={{ margin: "0 0 1.2mm" }}>
            <strong>{skill.label}:</strong> {skill.value}
          </p>
        ))}
      </div>

      <h2>Experiência Profissional</h2>
      {EXPERIENCE.map((job) => (
        <div key={job.company} style={{ breakInside: "avoid", marginBottom: "2.5mm" }}>
          <div className="cv-role">
            <div>
              <h3 style={{ fontWeight: 700 }}>{job.role}</h3>
              <p style={{ margin: 0, fontWeight: 600, color: "#333" }}>{job.company}</p>
            </div>
            <span className="cv-muted" style={{ fontSize: "8.5pt", whiteSpace: "nowrap" }}>
              {job.period}
            </span>
          </div>
          <ul style={{ fontSize: "8.8pt" }}>
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      ))}

      <h2>Formação Acadêmica</h2>
      <div className="cv-role">
        <div>
          <h3 style={{ fontWeight: 700 }}>Bacharelado em Engenharia de Software</h3>
          <p style={{ margin: 0, color: "#333" }}>UNDB — Unidade de Ensino Superior Dom Bosco</p>
        </div>
        <span className="cv-muted" style={{ fontSize: "8.5pt" }}>fev/2020 — dez/2024</span>
      </div>

      <h2>Certificações e Cursos</h2>
      <ul style={{ margin: 0, paddingLeft: "4mm" }}>
        {CERTIFICATIONS.map((cert) => (
          <li key={cert.title} style={{ marginBottom: "0.8mm" }}>
            <strong>{cert.title}</strong>
            {cert.issuer !== "Certificação" && cert.issuer !== "Estudos"
              ? ` — ${cert.issuer}`
              : ""}{" "}
            <span className="cv-muted">({cert.date})</span>
          </li>
        ))}
      </ul>

      <h2>Idiomas</h2>
      <p style={{ margin: 0 }}>
        Português (nativo) · Inglês (intermediário técnico, em desenvolvimento contínuo)
      </p>

      <p
        className="cv-muted"
        style={{ marginTop: "5mm", borderTop: "1px solid #ddd", paddingTop: "2mm", fontSize: "8pt" }}
      >
        Portfólio com projetos de dados e BI: {PROFILE.portfolio} · GitHub: {PROFILE.github}
      </p>
    </div>
  );
}
