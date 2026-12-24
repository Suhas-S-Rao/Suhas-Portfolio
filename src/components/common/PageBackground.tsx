import Image from "next/image";

interface PageBackgroundProps {
    src?: string;
    priority?: boolean;
}

const PageBackground = ({ src, priority = false }: PageBackgroundProps) => {
    if (!src) {
        return null;
    }
    return (
        <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-center opacity-80"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
        />
    );
};

export default PageBackground;
