import ServiceImageCard from "./ServiceImageCard.jsx";

export default function SocialMediaMarketingCard({ title, imageSrc = "/images/Socialmediamarketing.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
