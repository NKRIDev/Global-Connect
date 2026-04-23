/**
 * SearchBar component for the Hero section
 * @returns rendered search bar
 */
export function SearchBar(){
    return (
        <div className="flex w-full max-w-2xl items-center gap-4">
            <input 
                type="text" 
                placeholder="Rechercher un projet, une compétence, villes..." 
                className="w-full rounded-md border border-muted bg-transparent px-4 py-2 text-sm 
                focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 
                disabled:cursor-not-allowed disabled:opacity-50 shadow-sm" 
            />
            
            <button 
                className="cursor-pointer rounded-md bg-foreground px-4 py-2 text-sm font-medium text-white hover:bg-foreground/90 
                    focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2">
                Rechercher
            </button>
        </div>
    );
};