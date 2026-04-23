import { Link, useNavigate } from "react-router-dom";

export default function Footer(){
    const navigate = useNavigate();

    return (
        <footer className="flex flex-col  items-center justify-center bg-foreground px-4 py-16 text-white md:py-20">

            <div className="flex w-full max-w-7xl flex-col gap-12 md:gap-16 lg:flex-row lg:items-start lg:justify-between">

                {/**Title and desc */}
                <div className="flex max-w-md flex-col gap-4">
                    <h5 className="uppercase text-white font-black text-xl md:text-3xl">
                        GlobalConnect<span className="text-canary">.</span>
                    </h5>
                    <p className="max-w-sm font-medium text-muted/80 md:text-sm">
                        GlobalConnect est la plateforme qui met en relation des freelances et 
                        des clients sérieux dans 184 pays. Un seul critère, sans fioritures.
                    </p>
                </div>

                {/**Link */}
                <div className="grid w-full gap-8 sm:grid-cols-2 lg:max-w-xl lg:gap-12">
                    {/**Title and desc */}
                    <div className="flex flex-col gap-4">
                        <p className="uppercase text-canary text-sm tracking-widest font-bold">
                            Marketplace
                        </p>
                        <ul className="flex flex-col gap-2 max-w-sm font-medium text-muted/80 md:text-sm">
                            <li 
                                className="hover:text-canary cursor-pointer" 
                                onClick={() => navigate("/recherche")}>
                                    Parcourir les projets
                            </li>
                            <li className="hover:text-canary cursor-pointer">Dashboard</li>
                            <li className="hover:text-canary cursor-pointer">Répertoire des talents</li>
                            <li className="hover:text-canary cursor-pointer">Entreprise</li>
                        </ul>
                    </div>
                    
                    {/**Compagny */}
                    <div className="flex flex-col gap-4">
                        <p className="uppercase text-canary text-sm tracking-widest font-bold">
                            Nous
                        </p>
                        <ul className="flex flex-col gap-2 max-w-sm font-medium text-muted/80 md:text-sm">
                            <li className="hover:text-canary cursor-pointer">À propos</li>
                            <li className="hover:text-canary cursor-pointer">Manifesto</li>
                            <li className="hover:text-canary cursor-pointer">Manifeste</li>
                            <li className="hover:text-canary cursor-pointer">Presse</li>
                            <li>
                                <Link
                                    to="/mentions-legales"
                                    className="cursor-pointer transition hover:text-canary"
                                >
                                    Mentions légales
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/**Credits and Author */}
            <div className="max-w-7xl mt-20 flex w-full flex-col items-center gap-8">

                {/**Separator */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-muted-foreground/30 to-transparent" />

                <div className="flex w-full flex-col md:flex-row justify-between items-center gap-4 text-sm 
                    sm:text-xs text-muted-foreground uppercase tracking-wi font-medium">
                    
                    {/** Copyright & Concept */}
                    <p >
                        © {new Date().getFullYear()} Global Connect - Pensé & Conçu par {" "}
                        <a 
                            href="https://portfolio-kilyannb.vercel.app/" 
                            className="underline ml-1 text-white hover:text-canary transition-colors
                            duration-300 underline-offset-4 hover:underline"
                        >
                            BUJAUD Kilyann
                        </a>
                    </p>
                    
                    <a 
                        className="cursor-pointer underline ml-1 text-muted-foreground hover:text-white transition-colors
                        duration-300 underline-offset-4 hover:underline"
                        onClick={() => navigate("/mentions-legales")}
                    >
                        Mentions légales
                    </a>
                </div>
            </div>
        </footer>
    );
};
