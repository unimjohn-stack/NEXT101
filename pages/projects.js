import ProjectCard from "../Components/ProjectCard";

export async function getServerSideProps() {
  const projects = [
    {
      id: 1,
      title: "Car Landing Page",
      image:
        "https://images.unsplash.com/photo-1507882690564-a51298183825?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      title: "Real Estate Website",
      image:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200",
    },
  ];

  return {
    props: {
      projects,
    },
  };
}

export default function Projects({ projects }) {
  return (
    <>
      <h1>Projects</h1>

      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          image={project.image}
        />
      ))}
    </>
  );
}