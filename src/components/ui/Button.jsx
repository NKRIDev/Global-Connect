export default function Button({name, onClick}) {
    return (
        <button
            onClick={onClick}
            className="cursor-pointer text-sm uppercase font-medium rounded border border-charcoal
            bg-canary px-4 py-2 text-canary-foreground transition hover:bg-canary-glow"
        >
            {name}
        </button>
    );
}
