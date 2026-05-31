import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 py-16">
      <div className="flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-300 dark:border-gray-800 rounded-3xl bg-gray-50 dark:bg-card w-full max-w-4xl py-24 px-8">
        <h2 className="text-5xl md:text-6xl font-extrabold text-gray-400 dark:text-gray-600 mb-6 tracking-tight uppercase">
          Coming Soon
        </h2>
        <p className="text-gray-500 text-lg md:text-xl mb-10 max-w-lg">
          Boggaan iyo qaybtaan madasha weli laguma soo darin, dhowaan ayay si buuxda u soo baxaysaa...
        </p>
        <Link 
          href="/" 
          className="px-8 py-3.5 bg-deep-blue hover:bg-blue-800 dark:bg-gold-accent dark:hover:bg-yellow-500 text-white dark:text-black font-semibold rounded-xl transition-colors shadow-sm"
        >
          Ku Noqo Bogga Hore
        </Link>
      </div>
    </div>
  );
}
