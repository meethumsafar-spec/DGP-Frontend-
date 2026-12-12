import ServiceImageCard from "./ServiceImageCard.jsx";

export default function AppDevelopmentCard({ title, imageSrc = "/images/Appdevelopment.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
