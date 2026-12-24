import type { ReactNode } from "react";

interface BackgroundBlurProps {
    children: ReactNode;
}

const BackgroundBlur = ({ children }: BackgroundBlurProps) => {
    return (
        <div className="shadow-soft bg-surface/50 w-full space-y-5 rounded-xl border-1 border-white p-5 backdrop-blur-md">
            {children}
        </div>
    );
};

export default BackgroundBlur;
