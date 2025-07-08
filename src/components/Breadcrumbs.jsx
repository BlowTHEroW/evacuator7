import { Link, useLocation } from "react-router-dom";
import { breadcrumbLabels } from "@/data/services";

export default function Breadcrumbs() {
    const location = useLocation();
    const pathnames = location.pathname.split("/").filter((x) => x);

    return (
        <nav className="text-sm text-gray-600 px-4 pt-4 max-w-7xl mx-auto">
            <ol className="flex items-center space-x-2">
                <li>
                    <Link to="/" className="hover:text-orange-500">Главная</Link>
                </li>

                {pathnames.map((name, index) => {
                    const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
                    const isLast = index === pathnames.length - 1;
                    const label = breadcrumbLabels[name] || decodeURIComponent(name);

                    return (
                        <li key={routeTo} className="flex items-center space-x-2">
                            <span className="mx-1 text-gray-400">/</span>
                            {isLast ? (
                                <span className="text-gray-700 font-semibold">{label}</span>
                            ) : (
                                <Link to={routeTo} className="hover:text-orange-500">
                                    {label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
