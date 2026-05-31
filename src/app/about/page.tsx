import Image from "next/image";
import Link from "next/link";
import { BookOpen, Target, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6">
          Ku Saabsan <span className="text-deep-blue dark:text-gold-accent">Rugta Bukhaari</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Rugta Bukhaari waa madal lagu baahiyo cilmiga iyo aqoonta diini ah sidoo kale maqaaalo ogaalkaaga korinayaa, madashu waxay horumarinaysaa Akhriska iyo kobcinta garaadka bulshada Soomaaliyeed.
        </p>
      </div>

      {/* Author Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            Madashu waxay soo bandhigtaa maqaallo iyo qoraallo tayo leh oo la xiriira Diinta Islaamka, tarbiyadda, akhlaaqda, taariikhda Islaamka, iyo horumarinta nafta, si fududna loogu akhrisan karo afka Soomaaliga.
          </p>
          <p>
            Waxaan hiigsaneynaa inaan dhisno bulsho aqoon ku mideysan, isla markaana aan noqono meel lagu kalsoon yahay oo laga helo cilmi iyo wacyigelin diini ah oo casri ah.
          </p>
        </div>
        
        <div className="relative aspect-square md:aspect-auto md:h-[450px] rounded-3xl overflow-hidden shadow-2xl group border border-border">
          <Image
            src="/author-1.jpeg"
            alt="Qoraaga"
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/40 via-transparent to-transparent" />
        </div>
      </div>

      {/* Inspiration Banner */}
      <div className="relative rounded-3xl overflow-hidden mb-24 shadow-sm border border-border group bg-background">
        <div className="absolute inset-0 bg-gradient-to-br from-deep-blue/10 via-background to-gold-accent/5 dark:from-deep-blue/20 dark:to-gold-accent/10" />
        
        <div className="absolute -top-10 -right-10 p-12 opacity-5 pointer-events-none transition-transform duration-1000 group-hover:scale-110">
          <BookOpen className="w-80 h-80 text-foreground" />
        </div>
        
        <div className="relative p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="max-w-2xl mx-auto text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-foreground/5 rounded-full px-3 py-1 mb-6 border border-border">
              <span className="text-[11px] font-bold uppercase tracking-widest text-deep-blue dark:text-gold-accent">Dhambaalka Maanta</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-foreground mb-6 leading-tight">
              Cilmigu Waa Horseedka <span className="text-deep-blue dark:text-gold-accent">Nolosha</span>
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
              Raadinta aqoontu waa iftiinka iftiimiya maskaxda, kobciya garaadka, kuna bixiya fahamka dhabta ah ee diinta iyo dunida. Baro, baadh, oo noloshaada qiimo u yeel.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-24">
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="bg-deep-blue/10 dark:bg-gold-accent/10 p-4 rounded-2xl mb-4">
             <BookOpen className="h-10 w-10 text-deep-blue dark:text-gold-accent" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">Wax-soo-saarka <span className="text-deep-blue dark:text-gold-accent">Madasha</span></h2>
          <div className="w-24 h-1 bg-deep-blue dark:bg-gold-accent mt-4 rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Maqaallo diini ah" },
            { title: "Casharro iyo wacyigelin Islaami ah" },
            { title: "Qoraallo tarbiyadeed" },
            { title: "Suugaan iyo xikmado" },
            { title: "Horumarinta nafta iyo bulshada" },
            { title: "Dhiirrigelinta akhriska iyo qoraalka afka Soomaaliga" }
          ].map((item, idx) => (
            <div key={idx} className="group relative bg-card border border-border p-8 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden flex items-center justify-center text-center h-full">
               <div className="absolute top-0 left-0 w-full h-1.5 bg-deep-blue dark:bg-gold-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
               <h3 className="text-xl font-bold text-foreground leading-snug group-hover:text-deep-blue dark:group-hover:text-gold-accent transition-colors">
                 {item.title}
               </h3>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
