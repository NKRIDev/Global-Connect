import { ArrowUpRight, Shield } from "lucide-react";
import Card from "../../../components/ui/Card";

/**
 * Card weekly features
 * @returns cards
 */
export default function BudgetCard ({feature}){
    return (
        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2">
            
            {/**Card features */}
            <div className="grid gap-4">
                {feature.map((feature) => (
                    <Card
                        key={feature.title}
                        icon={feature.icon}
                        title={feature.title}
                        desc={feature.desc}
                    />
                ))}
            </div>
            
            {/**Main feature card */}
            <div className="group flex cursor-pointer flex-col justify-between rounded-2xl bg-foreground p-6 text-charcoal shadow-sm transition-all duration-200 
                ease-out hover:-translate-y-1 hover:shadow-xl md:p-8">
                
                <p className="text-xs text-canary font-bold uppercase tracking-[0.24em]">
                    Clients vérifiés
                </p>
                
                <div className="flex items-end justify-between gap-6">
                    <div className="max-w-md">
                        
                        <h3 className="mt-4 font-display text-2xl text-white font-black uppercase leading-none md:text-4xl">
                            Budget mis sous séquestre avant le début des travaux
                        </h3>
                    </div>
                </div>

                <div className="mt-4 flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                        <Shield className="text-canary" />
                        <p className="max-w-sm font-medium leading-relaxed text-muted/60 sm:text-base md:text-sm">
                            Aucune facture impayée depuis 2021
                        </p>
                    </div>

                    <ArrowUpRight className="shrink-0 text-white transition-transform duration-200 
                    group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
            </div>
        </div>
    );
};