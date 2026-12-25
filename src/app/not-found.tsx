import Link from "next/link";

const NotFound = () => {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
            <p className="text-7xl font-bold text-sky-600">404</p>

            <h1 className="mt-4 text-2xl font-semibold text-slate-800">
                Page not found
            </h1>

            <p className="mt-3 max-w-md text-sm text-slate-500">
                The page you are looking for does not exist or may have been
                moved.
            </p>

            <Link
                href="/"
                className="mt-6 rounded-lg bg-sky-600 px-6 py-3 text-sm font-medium text-white transition-colors hocus:bg-sky-700"
            >
                Back to Home
            </Link>
        </main>
    );
};

export default NotFound;
