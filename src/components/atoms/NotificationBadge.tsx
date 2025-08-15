import type { FC } from "react";
import { Badge } from "../ui/badge";

interface NotificationBadgeProps {
  count: number;
}

const NotificationBadge: FC<NotificationBadgeProps> = ({ count }) => {
  return (
    <Badge
      variant="destructive"
      className="absolute top-1 right-1 w-4 h-4 flex items-center justify-center rounded-full bg-[#EB5146] border border-white text-white text-[10px] font-medium leading-4 p-[1px]">
      {count > 99 ? "99+" : count}
    </Badge>
  );
};

export default NotificationBadge;
