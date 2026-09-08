import React from "react";

import { ReactComponent as ReactLogo } from "../../images/ReactLogo.svg";
import { ReactComponent as NodeLogo } from "../../images/NodejsLogo.svg";
import { ReactComponent as HtmlLogo } from "../../images/HtmlLogo.svg";
import { ReactComponent as CssLogo } from "../../images/CssLogo.svg";
import { ReactComponent as JsLogo } from "../../images/JavascriptLogo.svg";
import { ReactComponent as CSharpLogo } from "../../images/CSharpLogo.svg";
import { ReactComponent as JavaLogo } from "../../images/JavaLogo.svg";
import { ReactComponent as PythonLogo } from "../../images/PythonLogo.svg";
import { ReactComponent as SqlServerLogo } from "../../images/SQLServerLogo.svg";
import { ReactComponent as PostgreSqlLogo } from "../../images/PostgresqlLogo.svg";

import "./About.css";

const technologies = [
  {
    label: "React",
    category: "Frontend",
    Icon: ReactLogo,
  },
  {
    label: "JavaScript",
    category: "Frontend",
    Icon: JsLogo,
  },
  {
    label: "HTML",
    category: "Frontend",
    Icon: HtmlLogo,
  },
  {
    label: "CSS",
    category: "Frontend",
    Icon: CssLogo,
  },
  {
    label: "C#",
    category: "Backend",
    Icon: CSharpLogo,
  },
  {
    label: "Node.js",
    category: "Backend",
    Icon: NodeLogo,
  },
  {
    label: "SQL Server",
    category: "Database",
    Icon: SqlServerLogo,
  },
  {
    label: "PostgreSQL",
    category: "Database",
    Icon: PostgreSqlLogo,
  },
  {
    label: "Java",
    category: "Additional",
    Icon: JavaLogo,
  },
  {
    label: "Python",
    category: "Additional",
    Icon: PythonLogo,
  },
];

const CodingLanguages = () => {
  return (
    <div className="technology-grid">
      {technologies.map(({ label, category, Icon }) => (
        <article className="technology-card" key={label}>
          <div className="technology-icon">
            <Icon />
          </div>

          <div className="technology-copy">
            <h3>{label}</h3>

            <span>{category}</span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default CodingLanguages;