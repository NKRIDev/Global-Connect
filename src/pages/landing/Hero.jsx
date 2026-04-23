import { lazy, Suspense } from "react";
import { SearchBar } from "../../components/SearchBar";

const InteractiveGlobe = lazy(() => import("../../components/InteractiveGlobe"));

/**
 * Hero section of the landing page
 * @returns hero section
 */
export default function Hero(){
    const trendingProjects = [
        { name: "React"},
        { name: "Identité de marque"},
        { name: "Motion"},
        { name: "AI/ML"},
        { name: "Webflow"},
    ];
    
    return (
        <section className="min-h-screen px-4 py-16 md:py-20">

            <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)] lg:gap-12 xl:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.75fr)]">
                {/**Left Part */}
                <TextPart trendingProjects={trendingProjects}/>

                {/**Right Part : Earth */}
                <div className="relative mx-auto w-full max-w-[420px] lg:mt-6 lg:mr-0 lg:max-w-[460px]">
                    <Suspense fallback={
                        <div 
                            className="card-brutal flex h-[320px] w-full items-center justify-center 
                                rounded-[2rem] border-2 border-charcoal bg-charcoal md:h-[380px] xl:h-[440px]">
                            <p className="label-eyebrow bg-canary px-3 py-2">Chargement du globe</p>
                        </div>
                    }>
                        <InteractiveGlobe />
                    </Suspense>
                </div>
            </div>
        </section>
    );
};

/**
 * Text Part right part on the Hero 
 * @param trendingProjects project name
 * @returns right part
 */
function TextPart({trendingProjects}){
    return (
        <div className="relative z-10 flex flex-col items-start gap-8 lg:gap-10">
            
            {/**Eyebrow and Heading */}
            <div>
                <p className="label-eyebrow bg-canary p-1">En direct • 12 408 prestataires connectés</p>
                <div className="mt-6 w-full max-w-5xl">
                    <h1 className="font-display text-5xl font-black leading-none tracking-tight 
                    text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
                        Développez-vous à l'échelle mondiale. 
                        <span className="block text-canary">Recrutez partout.</span>
                    </h1>
                </div>
            </div>
            
            {/**Description */}
            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
                GlobalConnect est la plateforme qui met en relation des freelances et 
                des clients sérieux dans 184 pays. Un seul critère, sans fioritures.
            </p>
            
            {/**Search Bar */}
            <div className="w-full max-w-3xl">
                <SearchBar/>
                
                {/**Trending projects */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                    <p className="text-sm text-muted-foreground">Tendances :</p>
                    <div className="flex flex-wrap items-center gap-2">
                        {trendingProjects.map((project, index) => (
                            <span key={index} className="rounded-full bg-muted px-3 py-1 text-sm text-foreground">
                                {project.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};