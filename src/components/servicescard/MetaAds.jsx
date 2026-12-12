import ServiceImageCard from "./ServiceImageCard.jsx";

export default function MetaAdsCard({ title, imageSrc = "/images/MetaAds.jpg", ...props }) {
  return <ServiceImageCard title={title} imageSrc={imageSrc} {...props} />;
}
