import { useParams } from "react-router";
export default function CropDetails() {
  const { cropId } = useParams();
  return <div>Details for Crop #{cropId}</div>;
}
