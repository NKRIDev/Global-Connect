import { ArrowUpRight } from "lucide-react";

/**
 * Card
 * @param {object} props card props
 * @param {React.ComponentType} props.icon card icon
 * @param {string} props.title card title
 * @param {string} props.desc card description
 * @returns card format
 */
// eslint-disable-next-line no-unused-vars
export default function Card({ icon: Icon, title, desc }){
    return (
        <div 
            className="group flex h-full w-full cursor-pointer flex-col gap-5 rounded-2xl border border-transparent bg-muted p-5 
                shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:border-border/15 hover:bg-white hover:shadow-lg"
        >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-background transition-transform duration-200 group-hover:scale-105">
                <Icon className="transition-colors duration-200 group-hover:text-foreground" />
            </div>
            
            <div className="flex items-end justify-between gap-4">
                <div>
                    <h4 className="text-lg font-black">{title}</h4>
                    <p className="text-xs font-extralight uppercase tracking-[0.18em] text-muted-foreground">
                        {desc}
                    </p>
                </div>
                
                <ArrowUpRight className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
        </div>
    );
};
