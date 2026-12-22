import type { ReactNode } from "react";

interface BackgroundBlurProps {
    children: ReactNode;
}

const BackgroundBlur = ({ children }: BackgroundBlurProps) => {
    return (
        <div className="z-10 w-full space-y-5 rounded-xl border-1 border-white bg-white/50 p-5 shadow-md shadow-white backdrop-blur-md">
            {children}
        </div>
    );
};

export default BackgroundBlur;
