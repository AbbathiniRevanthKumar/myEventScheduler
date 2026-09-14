import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatCardProps = {
  title: string;
  value: number;
  icon?: ReactNode;
};

const StatCard = ({ title, value, icon }: StatCardProps) => {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-text-secondary">
          {title}
        </CardTitle>

        {icon && (
          <div className="text-text-secondary">
            {icon}
          </div>
        )}
      </CardHeader>

      <CardContent>
        <div className="text-2xl font-bold text-text-primary">
          {value}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;