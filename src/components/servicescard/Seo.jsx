import ServiceImageCard from "./ServiceImageCard.jsx";

export default function SeoCard({ title, imageSrc = "/images/Seo.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
