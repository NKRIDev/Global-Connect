import { Code, Palette, Sparkles, TrendingUp, Film, Target } from "lucide-react";
import WeekCard from "./categories/WeekCard";
import BudgetCard from "./categories/BudgetCard";

/**
 * Categories
 * @returns categories section
 */
export default function Categories(){

    /*
    Weekly feature
    */
    const featureWeek = [
        {
            title: "UI / Product Design",
            desc: "1 240 missions ouvertes",
            icon: Palette,
        },
        {
            title: "Brand Strategy",
            desc: "860 missions ouvertes",
            icon: Code,
        },
        {
            title: "Motion Design",
            desc: "540 missions ouvertes",
            icon: TrendingUp,
        },
        {
            title: "Creative Direction",
            desc: "320 missions ouvertes",
            icon: Sparkles,
        },
    ];

    /*
    Faeture budget
    */
    const featureBudget = [
        {
            title: "Motion & 3D",
            desc: "320 missions ouvertes",
            icon : Film,
        },
        {
            title: "Stratégie et Opérations",
            desc: "410 missions ouvertes",
            icon: Target,
        }
    ]
    

    return (
        <section className="min-h-screen px-4 py-16 md:py-20">

                {/**Category name */}
                <p className="uppercase text-xs font-black tracking-widest">Catégories</p>

                {/**Section info */}
                <div className="mt-4 flex w-full flex-col gap-5 md:mt-6 md:gap-8 lg:flex-row lg:items-end justify-between">
                    <h2 
                        className="max-w-4xl font-display font-black uppercase tracking-tight text-foreground text-2xl lg:text-5xl">
                        <span className="block">Tous les domaines.</span>
                        <span className="block">Tous les continents.</span>
                    </h2>
                    <p className="max-w-lg font-medium leading-relaxed text-muted-foreground sm:text-base md:text-sm">
                        Des agences de branding discrètes de Kyoto aux experts en croissance fulgurante de São Paulo,
                        trouvez ce qui correspond vraiment à vos besoins.
                    </p>
                </div>

                {/**Weekly card */}
                <WeekCard feature={featureWeek}/>
                
                {/**BudgetCard card */}
                <BudgetCard feature={featureBudget}/>
        </section>
    );
};
