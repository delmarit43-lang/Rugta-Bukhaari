import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-5xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6">
          Nala Soo <span className="text-deep-blue dark:text-gold-accent">Xiriir</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Wax su'aal ah ama faallo ah ma qabtaa? Fadlan nagala soo xiriir ciwaannada hoose ama foomka buuxi si aan kuugu soo jawaabno.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Xogta Xiriirka</h2>
          
          <div className="flex items-start gap-4">
            <div className="bg-muted dark:bg-card p-3 rounded-lg border border-border">
              <Mail className="h-6 w-6 text-deep-blue dark:text-gold-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Email</h3>
              <p className="text-muted-foreground mt-1">bukhaarimohamed3454@gmail.com</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="bg-muted dark:bg-card p-3 rounded-lg border border-border">
              <Phone className="h-6 w-6 text-deep-blue dark:text-gold-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Taleefan</h3>
              <p className="text-muted-foreground mt-1">+252 63 3454933</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-muted dark:bg-card p-3 rounded-lg border border-border">
              <MapPin className="h-6 w-6 text-deep-blue dark:text-gold-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Ciwaanka</h3>
              <p className="text-muted-foreground mt-1">Hargiesa, Somaliland</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-card border border-border p-8 rounded-2xl shadow-md">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Magacaaga</label>
              <input 
                id="name"
                type="text" 
                placeholder="Gali magacaaga" 
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-gold-accent transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email-kaaga</label>
              <input 
                id="email"
                type="email" 
                placeholder="Gali email-kaaga" 
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-gold-accent transition-shadow"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Farriintaada</label>
              <textarea 
                id="message"
                placeholder="Halkan ku qor farriintaada..." 
                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-deep-blue dark:focus:ring-gold-accent transition-shadow resize-none h-32"
              ></textarea>
            </div>
            <button 
              type="button"
              className="w-full bg-deep-blue hover:bg-deep-blue/90 text-white font-semibold flex items-center justify-center px-4 py-3 rounded-lg transition-colors text-sm shadow hover:scale-[1.02] active:scale-[0.98]"
            >
              Dir Farriinta
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
