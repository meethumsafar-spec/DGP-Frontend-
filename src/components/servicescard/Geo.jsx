import ServiceImageCard from "./ServiceImageCard.jsx";

export default function GeoCard({ title, imageSrc = "/images/Geo.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
