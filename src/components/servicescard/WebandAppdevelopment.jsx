import ServiceImageCard from "./ServiceImageCard.jsx";

export default function WebDevelopmentCard({ title, imageSrc = "/images/WebDeveloper.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
