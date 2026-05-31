export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-3xl">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-foreground tracking-tight uppercase mb-4">
          Siyaasadda <span className="text-deep-blue dark:text-gold-accent">Khaaska</span>
        </h1>
        <p className="text-muted-foreground">
          Cusboonaysiinta dambe: Maajo 25, 2026
        </p>
        <div className="w-24 h-1 bg-deep-blue dark:bg-gold-accent mt-4 rounded-full" />
      </div>

      <div className="space-y-10 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">1. Hordhaca</h2>
          <p>
            Rugta Bukhaari waxay si adag u xurmeysaa khaasiyada isticmaalayaasha. Siyaasadda khaaska ee ah waxay sharaxaysaa sida aan u ururinno, u isticmaalno, oo aan u ilaalinno macluumaadkaaga shakhsiyeed marka aad isticmaasho goobteenna.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">2. Macluumaadka Aan Ururinno</h2>
          <p className="mb-3">
            Marka aad gelayso ama isticmaalayso Rugta Bukhaari, waxaan uruurin karnaa macluumaadka soo socda:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>Magacaaga iyo cinwaanka email-kaaga (marka aad is geliso).</li>
            <li>Macluumaadka Google account-kaaga (haddaad isticmaalayso Google Sign-In).</li>
            <li>Xogta isticmaalka goobta (bogagga la booqday, wakhtiga la qaatay, iwm).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">3. Sida Aan U Isticmaalno Xogta</h2>
          <p className="mb-3">Waxaan isticmaalnaa macluumaadka aan uruurinno si aan u:</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>Ku maamulno account-kaaga oo soo gelin kuu samayno.</li>
            <li>Horumarinno iyo habbeyno khibradaada isticmaalka.</li>
            <li>Kuu soo diro xog ku saabsan maqaallada cusub (haddaad og tahay).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">4. Ilaalinta Xogta</h2>
          <p>
            Waxaan isticmaalnaa tallaabooyinka amniga caadiga ah si aan ugu ilaalinno macluumaadkaaga. Si kastaba ha ahaatee, hab kasta oo gudbinta internetka ah ama kaydinta elektarooniga ah kuma sugnaan karaan si buuxda.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">5. Wadaagida Xogta</h2>
          <p>
            Rugta Bukhaari kama gadasho, iska beddesho, ama kiriisato macluumaadkaaga shakhsiyeed lamaaneyaasha kale. Tani kuma jirto dhacdooyinka ay sharcigu qasabo ama xaaladaha muhiimka ah.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">6. Xaquuqdaada</h2>
          <p className="mb-3">Adigu waxaad leedahay xaq aad u:</p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li>Hesho nuqulka macluumaadkaaga noo haysanna.</li>
            <li>Xidhid ama tirtirto account-kaaga.</li>
            <li>Ka baxdo liistada warbaahinta iimaylka.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">7. Nala Soo Xiriir</h2>
          <p>
            Haddaad su&apos;aalo ka qabto siyaasadda khaaska, fadlan nala soo xiriir: <a href="mailto:bukhaarimohamed3454@gmail.com" className="text-deep-blue dark:text-gold-accent hover:underline font-semibold">bukhaarimohamed3454@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
