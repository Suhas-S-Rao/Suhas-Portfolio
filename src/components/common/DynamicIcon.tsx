import { ICONS, type IconKey } from "@/constants/icons";

interface DynamicIconProps {
    name: IconKey;
    size?: number;
    className?: string;
    strokeWidth?: number;
}

const DynamicIcon = ({
    name,
    size = 20,
    className,
    strokeWidth = 2,
}: DynamicIconProps) => {
    const Icon = ICONS[name];
    if (!Icon) {
        return null;
    }
    return <Icon size={size} className={className} strokeWidth={strokeWidth} />;
};

export default DynamicIcon;
