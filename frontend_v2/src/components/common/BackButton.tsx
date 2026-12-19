import { ArrowLeftCircle } from "lucide-react";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";

type Props = {
  backText?: string;
};

function BackButton({ backText = "Back" }: Props) {
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };
  return (
    <Button variant={"outline"} onClick={handleBack}>
      <ArrowLeftCircle />
      <div className=" capitalize">{backText}</div>
    </Button>
  );
}

export default BackButton;
