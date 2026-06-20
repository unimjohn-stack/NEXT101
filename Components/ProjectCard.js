import Image from "next/image";

export default function ProjectCard({ title, image }) {
  return (
    <div>
      <Image
        src={image}
        width={400}
        height={250}
        alt={title}
      />
      <h2>{title}</h2>
    </div>
  );
}