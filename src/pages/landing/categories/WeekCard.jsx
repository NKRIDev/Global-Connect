import { ArrowUpRight, Flashlight } from "lucide-react";
import Card from "../../../components/ui/Card";

/**
 * Card weekly features
 * @returns cards
 */
export default function WeekCard ({feature}){
    return (
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2">
            
            {/**Main feature card */}
            <div className="group flex min-h-[320px] cursor-pointer flex-col justify-between rounded-2xl bg-canary p-6 text-charcoal 
            shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl md:min-h-[380px] md:p-8">
                
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-charcoal text-canary transition-transform duration-200 group-hover:scale-105">
                    <Flashlight />
                </div>
                
                <div className="flex items-end justify-between gap-6">
                    <div className="max-w-md">
                        <p className="text-xs font-black uppercase tracking-[0.24em] text-charcoal/70">
                        À l'honneur cette semaine
                        </p>
                        
                        <h3 className="mt-4 font-display text-3xl font-black uppercase leading-none md:text-5xl">
                            187 projets triés à la main.
                        </h3>
                        
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/75 md:text-base">
                            Des briefs clairs, des budgets validés et des équipes sérieuses prêtes à avancer vite.
                        </p>
                    </div>
                    
                    <ArrowUpRight className="shrink-0 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
            </div>
            
            {/**Card features */}
            <div className="grid gap-4 sm:grid-cols-2">
                {feature.map((feature) => (
                    <Card
                        key={feature.title}
                        icon={feature.icon}
                        title={feature.title}
                        desc={feature.desc}
                    />
                ))}
            </div>
        </div>
    );
};