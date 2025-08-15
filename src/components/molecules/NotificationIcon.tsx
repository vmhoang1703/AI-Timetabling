import type { FC, ReactNode } from "react";
import IconButton from "../atoms/IconButton";
import NotificationBadge from "../atoms/NotificationBadge";

interface NotificationIconProps {
  icon: ReactNode;
  count: number;
  onClick?: () => void;
}

const NotificationIcon: FC<NotificationIconProps> = ({ icon, count, onClick }) => {
  return (
    <IconButton onClick={onClick}>
      {icon}
      <NotificationBadge count={count} />
    </IconButton>
  );
};

export default NotificationIcon;
