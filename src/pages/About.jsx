import { Link } from "react-router-dom";
import Icon from "../components/Icon.jsx";
import Illustration from "../components/Illustration.jsx";

const FEATURES = [
  { icon: "layers", title: "Full CRUD", text: "Create, view, edit and delete student records with simple forms and a clean table." },
  { icon: "search", title: "Search & Filters", text: "Find students quickly by name or email and filter by course or status." },
  { icon: "target", title: "Live Dashboard", text: "Total, active and inactive counts update the moment a record changes." },
  { icon: "database", title: "Saved in Browser", text: "Records are kept in LocalStorage, so nothing is lost when you refresh." },
  { icon: "smartphone", title: "Fully Responsive", text: "Works on desktops, laptops, tablets and phones with a collapsible menu." },
  { icon: "shield", title: "Safe Deletion", text: "A confirmation dialog protects you from deleting a record by mistake." },
];

export default function About() {
  return (
    <div className="page">
      <section className="welcome-card about-hero">
        <div className="welcome-text">
          <h1>About StudentHub</h1>
          <h2>A simple home for student records</h2>
          <p>
            StudentHub is a student management system built with React JS. It helps an institute keep
            every student's details organised, up to date and easy to find.
          </p>
          <Link to="/students" className="btn btn-primary">
            View Students <Icon name="arrowRight" size={16} />
          </Link>
        </div>
        <Illustration />
      </section>

      <section className="two-col">
        <div className="card">
          <h3 className="card-title"><Icon name="target" size={20} /> Our Purpose</h3>
          <p>
            Managing students on paper or in scattered spreadsheets is slow and error-prone. StudentHub
            replaces that with one tidy dashboard where an administrator can register a student in seconds,
            correct mistakes instantly and always see how many students are active or inactive.
          </p>
        </div>
        <div className="card">
          <h3 className="card-title"><Icon name="users" size={20} /> How It Helps</h3>
          <p>
            Each record stores the name, email, course, semester and status of a student. Searching,
            filtering and pagination make large lists easy to browse, while the dashboard gives a quick
            overview of the whole institute at a glance.
          </p>
        </div>
      </section>

      <section>
        <h3 className="section-heading">Main Features</h3>
        <div className="feature-grid">
          {FEATURES.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <span className="feature-icon"><Icon name={feature.icon} size={22} /></span>
              <h4>{feature.title}</h4>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
