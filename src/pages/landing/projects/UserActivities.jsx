import ActivitiesList from "./ActivitiesList";

/**
 * Recent user activity
 * @returns activity card
 */
export default function UserActivities(){
    return (
        <div className="mt-4 rounded-[1.75rem] bg-charcoal p-5 text-white md:mt-6 md:p-6">

            {/**Title */}
            <p className="text-xs font-black uppercase tracking-widest text-canary">
                Activités en direct
            </p>
            <h3 className="max-w-2xl font-black uppercase tracking-tight text-white text-xl lg:text-2xl">
                Nos talents
            </h3>
            
            {/**Activities list */}
            <ActivitiesList/>
        </div>
    );
};