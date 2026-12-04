/* Drop real pictures into /public/photos and pass src="/photos/name.jpg".
   Without src, a labelled placeholder is rendered. */
export default function Photo({
    src,
    alt,
    label,
    className = "",
}: {
    src?: string;
    alt: string;
    label?: string;
    className?: string;
}) {
    if (src) {
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={src} alt={alt} className={`object-cover rounded-box w-full h-full ${className}`} />;
    }
    return (
        <div
            role="img"
            aria-label={alt}
            className={`flex items-center justify-center rounded-box bg-base-300 text-base-content/50 text-sm text-center p-4 w-full h-full ${className}`}
        >
            {label ?? "Photo coming soon"}
        </div>
    );
}
