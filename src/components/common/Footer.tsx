import { CodeXml } from "lucide-react";

const Footer = () => {
    return (
        <footer className="border-t border-sky-100 bg-white px-6 py-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                    {" "}
                    <CodeXml size={20} />
                </div>
                <h3 className="text-base font-semibold text-slate-800">
                    Suhas S Rao
                </h3>
                <p className="text-sm text-slate-500">
                    Software Developer · Technical Leadership
                </p>
                <div className="h-px w-16 bg-sky-200" />
                <p className="text-xs text-slate-400">
                    Designed & Built with passion in India
                </p>
                <p className="text-xs text-slate-400">
                    © {new Date().getFullYear()} Suhas S Rao. All rights
                    reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
