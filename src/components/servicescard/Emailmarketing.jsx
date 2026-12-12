import ServiceImageCard from "./ServiceImageCard.jsx";

export default function EmailMarketingCard({ title, imageSrc = "/images/EmailMarketing.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
