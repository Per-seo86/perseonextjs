import type { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import QuickEmailForm from '@/components/QuickEmailForm';
import { WebPageJsonLd } from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Consulenza SEO in Basilicata: Potenza, Matera e oltre | Perseo',
  description: 'Consulenza SEO in Basilicata per turismo, agroalimentare, aziende B2B e professionisti di Potenza e Matera. Farsi trovare in regione e fuori.',
};

const linkClass = 'text-purple-600 hover:underline';

export default function ConsulenzaSEOBasilicata() {
  return (
    <div>
      <WebPageJsonLd path="/consulenza-seo-in-basilicata/" metadata={metadata} />
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-400 to-cyan-400 text-white pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <Breadcrumb items={[{ label: 'Consulente SEO', href: '/consulente-seo' }, { label: 'Consulenza SEO in Basilicata' }]} light />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Consulenza SEO in Basilicata: farsi trovare in una regione piccola, da un pubblico grande
          </h1>
          <p className="text-lg md:text-xl inline-block bg-purple-600/70 px-6 py-2 rounded">
            per aziende lucane che vogliono farsi trovare, anche fuori regione
          </p>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-20 md:h-28">
            <path d="M0,60 C360,120 1080,0 1440,60 L1440,100 L0,100 Z" fill="white" opacity="0.4"/>
            <path d="M0,80 C400,20 1000,100 1440,50 L1440,100 L0,100 Z" fill="white" opacity="0.6"/>
            <path d="M0,90 C300,50 900,110 1440,70 L1440,100 L0,100 Z" fill="white"/>
          </svg>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">

          {/* Contesto */}
          <h2 className="text-3xl font-bold mb-6">SEO in Basilicata: una regione piccola è davvero un limite?</h2>
          <p className="text-gray-700 mb-4">
            La Basilicata ha poco più di mezzo milione di abitanti, due province e 131 comuni. Se ragioni solo sul mercato locale, i numeri sembrano piccoli. Lo sono. Ma la domanda che arriva da fuori regione, no.
          </p>
          <p className="text-gray-700 mb-4">
            Matera dopo il 2019 (l&apos;anno da Capitale europea della cultura) la cercano da tutta Italia e da mezzo mondo. Maratea, il Pollino, le Dolomiti Lucane, la costa del Metapontino: sono nomi che la gente digita su Google quando organizza le vacanze. Lo stesso vale per l&apos;Aglianico del Vulture o il peperone crusco, che si cercano a Milano molto più che a Potenza.
          </p>
          <p className="text-gray-700 mb-12">
            La SEO (l&apos;insieme di attività che servono a far comparire un sito tra i primi risultati di Google) serve proprio a questo: intercettare chi ti sta già cercando, ovunque si trovi. In una regione con pochi abitanti e tanta domanda esterna, è uno degli strumenti che rendono di più.
          </p>

          {/* Chi cerca */}
          <h2 className="text-3xl font-bold mb-6">Chi cerca la Basilicata su Google?</h2>
          <p className="text-gray-700 mb-4">
            Dipende dal settore. Ma, semplificando, le aziende lucane che possono crescere con la SEO rientrano quasi sempre in uno di questi gruppi:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-12 space-y-2">
            <li>
              <strong>Turismo e ospitalità:</strong> B&amp;B nei Sassi, agriturismi nel Pollino, lidi e strutture tra Maratea e Policoro. Oggi molti vivono di Booking e Airbnb, e su ogni prenotazione lasciano una commissione. Un sito che si posiziona porta prenotazioni dirette.
            </li>
            <li>
              <strong>Agroalimentare:</strong> vino del Vulture, peperoni di Senise, pane di Matera, ortofrutta del Metapontino. Il cliente è quasi sempre fuori regione, quindi l&apos;e-commerce e le schede prodotto devono farsi trovare in tutta Italia.
            </li>
            <li>
              <strong>Industria e indotto:</strong> le aziende che lavorano attorno all&apos;area industriale di Melfi o alle attività estrattive della Val d&apos;Agri vendono ad altre aziende. Cercano poche ricerche, molto tecniche, che però valgono una commessa.
            </li>
            <li>
              <strong>Professionisti e attività locali:</strong> studi, medici, artigiani e negozi di Potenza e Matera. Qui conta la ricerca &ldquo;vicino a me&rdquo; e una scheda Google Business Profile (la scheda che compare su Google Maps) curata davvero.
            </li>
          </ul>

          {/* Errori */}
          <h2 className="text-3xl font-bold mb-6">Cosa sbaglia spesso chi fa SEO in una regione poco popolata?</h2>
          <p className="text-gray-700 mb-6">
            Lavorando in Calabria, che ha un tessuto economico molto simile, gli errori che vedo più spesso sono sempre gli stessi.
          </p>

          <h3 className="text-2xl font-bold mb-4">Inseguire i volumi di ricerca</h3>
          <p className="text-gray-700 mb-8">
            &ldquo;Commercialista Potenza&rdquo; non avrà mai i volumi di &ldquo;commercialista Milano&rdquo;. E va benissimo. Venti ricerche al mese fatte da persone che hanno già deciso di cercare un commercialista valgono più di mille visite di curiosi. In una regione piccola la keyword giusta raramente è quella con più ricerche: è quella con l&apos;intenzione più chiara. Se vuoi capire quali ricerche ti portano già visite, parti dalla{' '}
            <Link href="/seo/keyword-research-google-search-console/" className={linkClass}>keyword research con Search Console</Link>.
          </p>

          <h3 className="text-2xl font-bold mb-4">Dimenticare la scheda su Google Maps</h3>
          <p className="text-gray-700 mb-8">
            Per un&apos;attività locale, la scheda Google Business Profile spesso porta più contatti del sito. Orari sbagliati, foto di dieci anni fa, recensioni senza risposta: sono dettagli che fanno scegliere il concorrente di fronte.
          </p>

          <h3 className="text-2xl font-bold mb-4">Parlare solo in italiano a un pubblico internazionale</h3>
          <p className="text-gray-700 mb-8">
            Chi gestisce una struttura a Matera lo sa: una buona parte degli ospiti arriva dall&apos;estero. Un sito solo in italiano rinuncia in partenza a quella domanda. Ma tradurre non basta: serve una versione pensata per chi cerca in inglese o in tedesco, con le giuste impostazioni tecniche. Ne ho parlato nella guida su{' '}
            <Link href="/seo/come-internazionalizzare-in-modo-ottimale-un-sito/" className={linkClass}>come internazionalizzare un sito</Link>.
          </p>

          <h3 className="text-2xl font-bold mb-4">Delegare tutto ai portali</h3>
          <p className="text-gray-700 mb-12">
            Booking, TripAdvisor, i marketplace: sono utili, ma la vetrina non è tua. Il giorno in cui cambiano le regole o alzano le commissioni, non puoi farci niente. Il sito è l&apos;unico canale su cui hai il controllo.
          </p>

          <QuickEmailForm />

          {/* Perché da Cosenza */}
          <h2 className="text-3xl font-bold mb-6">Perché un consulente SEO da Cosenza per la Basilicata?</h2>
          <p className="text-gray-700 mb-4">
            Innanzitutto per la vicinanza. Il Pollino, il parco nazionale più grande d&apos;Italia, è per metà calabrese e per metà lucano. Da Cosenza a Potenza o a Matera ci sono un paio d&apos;ore di macchina: se serve vederci di persona, ci vediamo.
          </p>
          <p className="text-gray-700 mb-4">
            Poi per il contesto. Calabria e Basilicata hanno problemi simili: piccole imprese, aziende familiari, prodotti eccellenti che online quasi non esistono, turismo che dipende dai portali. Conosco quel tipo di mercato e quel tipo di cliente, che spesso ha poco tempo e ancora meno voglia di sentir parlare di &ldquo;algoritmi&rdquo;.
          </p>
          <p className="text-gray-700 mb-12">
            Il lavoro, comunque, si fa in gran parte da remoto: Search Console, analisi, contenuti e report non hanno bisogno di una scrivania condivisa.
          </p>

          {/* Metodo */}
          <h2 className="text-3xl font-bold mb-6">Come lavoro, dalla regione alle singole città</h2>
          <p className="text-gray-700 mb-4">
            Non esiste un pacchetto uguale per tutti. Esiste un metodo, che adatto a ogni progetto:
          </p>
          <ol className="list-decimal pl-6 text-gray-700 mb-6 space-y-2">
            <li><strong>Analisi della domanda:</strong> cosa cercano davvero i tuoi potenziali clienti, in Basilicata e fuori, con Search Console e SEOZoom.</li>
            <li><strong>Controllo tecnico del sito:</strong> velocità, indicizzazione, errori che impediscono a Google di leggere le pagine.</li>
            <li><strong>Priorità:</strong> cosa sistemare subito, cosa dopo e cosa lasciar perdere. Con un budget piccolo è la fase che fa più differenza.</li>
            <li><strong>Contenuti e schede:</strong> pagine che rispondono alle ricerche vere, e una scheda Google Business Profile all&apos;altezza.</li>
            <li><strong>Misurazione:</strong> report su visite, contatti e richieste, non su &ldquo;posizioni&rdquo; fini a sé stesse.</li>
          </ol>
          <p className="text-gray-700 mb-12">
            Se lavori anche in Calabria, trovi qui la pagina sulla{' '}
            <Link href="/consulenza-seo-in-calabria" className={linkClass}>consulenza SEO in Calabria</Link> e quella dedicata a{' '}
            <Link href="/consulenza-seo-a-cosenza" className={linkClass}>Cosenza</Link>, da dove lavoro.
          </p>

          {/* Chiusura */}
          <h2 className="text-3xl font-bold mb-6">Da &ldquo;vergogna nazionale&rdquo; a patrimonio dell&apos;umanità</h2>
          <p className="text-gray-700 mb-4">
            Negli anni Cinquanta i Sassi di Matera venivano chiamati &ldquo;vergogna nazionale&rdquo;. Nel 1993 sono diventati patrimonio UNESCO. Le pietre erano le stesse: è cambiato il modo in cui il mondo le guardava.
          </p>
          <p className="text-gray-700 mb-4">
            Con molte aziende lucane succede qualcosa di simile. Il prodotto c&apos;è, la qualità pure. Manca solo che qualcuno, cercando, le trovi.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <ContactForm
            title="Vuoi far trovare la tua azienda lucana?"
            subtitle="Inviami una email personalizzata"
          />
        </div>
      </section>
    </div>
  );
}
