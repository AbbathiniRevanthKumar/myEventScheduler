import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

type ContentCardProps = {
  title: string;
  value: string;
  icon?: ReactNode;
};

const ContentCard = ({ title, value }: ContentCardProps) => {
  return (
    <Card className="flex-1 min-w-0">
      <CardContent>
        <div className="text-xs text-text-secondary capitalize">
            {title}
        </div>
        <div className="text-sm text-text-primary text-nowrap overflow-hidden" >
          {value }
        </div>
      </CardContent>
    </Card>
  );
};

export default ContentCard;