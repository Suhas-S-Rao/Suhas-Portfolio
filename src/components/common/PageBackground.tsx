import Image from "next/image";

interface PageBackgroundProps {
    src?: string;
}

const PageBackground = ({ src }: PageBackgroundProps) => {
    if (!src) {
        return;
    }
    return (
        <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            className="-z-10 object-cover object-center opacity-80"
            loading="eager"
        />
    );
};

export default PageBackground;
