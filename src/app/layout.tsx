import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Suhas S Rao | Software Developer",
    description:
        "Explore the portfolio of Suhas S Rao, a software developer experienced in enterprise applications, technical leadership, project management and digital solutions.",
    openGraph: {
        title: "Suhas S Rao | Software Developer",
        description:
            "Explore my experience in software development, technical leadership and project management.",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Suhas S Rao | Software Developer",
        description:
            "Explore my experience in software development, technical leadership and project management.",
    },
    metadataBase: new URL("https://suhassrao.in"),
    alternates: {
        canonical: "/",
    },
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    return (
        <html lang="en">
            <body>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Person",
                            name: "Suhas S Rao",
                            url: "https://suhassrao.in",
                            jobTitle: "Software Developer",
                        }),
                    }}
                />
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
