// Blog posts data
export interface Post {
  slug: string;
  title: string;
  category: string;
  subcategory?: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
  imageAiGenerated?: boolean; // true se l'immagine di copertina è generata/modificata con IA (AI Act art. 50)
  sections?: PostSection[];
}

export const categoryMeta: Record<string, { name: string; parent?: string }> = {
  'analisi-dei-dati':      { name: 'Analisi dei dati' },
  'google-ads':            { name: 'Google Ads' },
  'seo':                   { name: 'SEO' },
  'technical-seo':         { name: 'Guide alla SEO tecnica',               parent: 'seo' },
  'cms-framework':         { name: 'CMS/Framework',                        parent: 'seo' },
  'copywriting':           { name: 'Guide alla SEO copywriting',            parent: 'seo' },
  'seo-off-page':          { name: 'SEO off-page',                         parent: 'seo' },
  'meta-ads':              { name: 'Meta Ads' },
  'creativita-meta-ads':   { name: 'Guide alle creatività per le Meta Ads', parent: 'meta-ads' },
  'strategie-meta-ads':    { name: 'Guide alle strategie Meta Ads',         parent: 'meta-ads' },
};

export interface PostSection {
  type: 'heading' | 'paragraph' | 'code' | 'image' | 'list' | 'table';
  content?: string;
  level?: number; // for headings (2, 3, 4)
  language?: string; // for code blocks
  items?: string[]; // for lists
  alt?: string; // for images
  src?: string; // for images
  aiGenerated?: boolean; // for images: true se generata/modificata con IA, mostra la dicitura (AI Act art. 50)
  headers?: string[]; // for tables
  rows?: { label: string; pro: string[]; contro: string[] }[]; // for tables
}

export const posts: Post[] = [
  {
    slug: 'guida-pratica-all-htaccess-redirect-cache-e-seo-tecnica',
    title: 'Guida pratica all\'.htaccess: redirect, cache e SEO tecnica',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2025-12-15',
    excerpt: 'Se il tuo sito gira su Apache, il file .htaccess è la chiave per affinare SEO tecnica, performance e sicurezza senza toccare la configurazione globale del server.',
    content: '',
    image: '/images/htaccess-featured.jpg',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Cos\'è l\'.htaccess e perché conta per la SEO'
      },
      {
        type: 'paragraph',
        content: 'Se il tuo sito gira su Apache, il file .htaccess è la chiave per affinare SEO tecnica, performance e sicurezza senza toccare la configurazione globale del server. Con poche direttive puoi gestire redirect 301, canonicalizzazione, URL rewriting con mod_rewrite, cache browser e compressione gzip, impattando in modo diretto su crawl budget, Core Web Vitals e stabilità del sito. È uno strumento potente ma sensibile: un carattere fuori posto può portare a un errore 500, quindi conviene procedere con metodo e test mirati.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Dove si trova e come modificarlo senza rischi'
      },
      {
        type: 'paragraph',
        content: 'Trovi l\'.htaccess nella root del sito (spesso public_html o htdocs) e, su WordPress, nella stessa cartella del file wp-config.php. Se non lo vedi nel file manager o via FTP, attiva la visualizzazione dei file nascosti e verifica i permessi corretti. Prima di ogni modifica scarica una copia di backup, usa un editor di testo semplice e testa subito l\'apertura di homepage e pagine interne per intercettare errori. Se compaiono errori 500 o redirect loop, ripristina il file precedente e reintroduci le modifiche a piccoli passi.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Redirect 301/302 e canonicalizzazione del dominio'
      },
      {
        type: 'paragraph',
        content: 'I redirect 301 consolidano il valore SEO quando cambi URL, mentre i 302 sono temporanei e indicano transizioni brevi. Nella pratica quotidiana conviene impostare una sola versione canonica del dominio (con o senza www) e forzare https per eliminare duplicati tra protocolli e host. Se lavori a una migrazione, mappa URL vecchi e nuovi e preferisci redirect diretti (senza catene 301→301) per ridurre latenza e perdita di segnali.'
      },
      {
        type: 'code',
        language: 'apache',
        content: `# Abilita mod_rewrite
<IfModule mod_rewrite.c>
RewriteEngine On
</IfModule>

# Redirect 301 pagina → pagina
Redirect 301 /vecchia-pagina/ https://www.tuosito.it/nuova-pagina/

# Forza HTTPS su tutto il sito
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://www.tuosito.it/$1 [L,R=301]
</IfModule>

# Forza www
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTP_HOST} !^www\\.tuosito\\.it [NC]
RewriteRule ^(.*)$ https://www.tuosito.it/$1 [L,R=301]
</IfModule>`
      },
      {
        type: 'heading',
        level: 2,
        content: 'Gestione degli errori: pagina 404 utile ed errori 500 da evitare'
      },
      {
        type: 'paragraph',
        content: 'Una pagina 404 personalizzata aiuta l\'utente a rientrare nel percorso giusto e riduce pogo sticking e rimbalzi. In ottica SEO conviene offrire ricerca interna, link alle categorie principali e magari i contenuti più letti, così da recuperare sessioni altrimenti perse. Gli errori 500, invece, sono sintomo di regole malformate o moduli mancanti: controlla i log del server e prova le modifiche in staging quando possibile.'
      },
      {
        type: 'code',
        language: 'apache',
        content: `# Pagine di errore personalizzate
ErrorDocument 404 /pagina-404.html
ErrorDocument 403 /errore-403.html
ErrorDocument 500 /errore-500.html`
      },
      {
        type: 'heading',
        level: 2,
        content: 'Cache browser: Expires e Cache-Control per asset statici'
      },
      {
        type: 'paragraph',
        content: 'Impostare header di cache per immagini, CSS e JavaScript riduce richieste ripetute e migliora LCP e TTFB percepito. Se versioni gli asset (query string o filename hashing), puoi spingere su max-age elevati; in caso contrario scegli durate più caute per evitare problemi di aggiornamento. Una combinazione di Expires e Cache-Control è semplice da mantenere e ben supportata.'
      },
      {
        type: 'code',
        language: 'apache',
        content: `# Expires headers
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Cache-Control
<IfModule mod_headers.c>
<FilesMatch "\\.(js|css|png|jpg|jpeg|gif|webp)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
</IfModule>`
      },
      {
        type: 'heading',
        level: 2,
        content: 'Compressione gzip (e Brotli) per ridurre il peso delle risorse'
      },
      {
        type: 'paragraph',
        content: 'La compressione gzip è un quick win che abbatte il peso di HTML, CSS e JS, migliorando tempi di download e punteggi PageSpeed Insights.'
      },
      {
        type: 'code',
        language: 'apache',
        content: `# Compressione gzip
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/plain text/xml
AddOutputFilterByType DEFLATE text/css
AddOutputFilterByType DEFLATE application/javascript
AddOutputFilterByType DEFLATE application/json
</IfModule>`
      },
      {
        type: 'paragraph',
        content: 'La compressione gzip è un quick win che abbatte il peso di HTML, CSS e JS, migliorando tempi di download e punteggi PageSpeed Insights. Se il tuo hosting supporta Brotli a livello di server, otterrai spesso ratio migliori, ma da .htaccess la strada più semplice resta mod_deflate. Dopo l\'attivazione testa con uno strumento di verifica della compressione per confermare che gli header siano corretti.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'URL rewriting con mod_rewrite: URL SEO friendly'
      },
      {
        type: 'paragraph',
        content: 'Gli URL parlanti aiutano la scansione e migliorano il CTR mostrando percorsi chiari e parole chiave rilevanti. Con mod_rewrite puoi trasformare query string in path leggibili, mantenendo il backend invariato. Ricorda che su WordPress i pretty permalink sono gestiti dal core: limita le personalizzazioni per evitare conflitti con plugin e rewrite rule esistenti.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Sicurezza di base: directory listing e file sensibili'
      },
      {
        type: 'paragraph',
        content: 'Disattivare il directory listing impedisce che vengano elencati file e cartelle quando manca un index, una misura semplice ma efficace. Per i file critici su Apache 2.4, usa la direttiva moderna Require all denied, così eviti vecchie sintassi deprecate e chiudi varchi banali. Integra queste regole con una WAF o limitazioni a livello di hosting quando gestisci pannelli di amministrazione.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Best practice e test senza sorprese'
      },
      {
        type: 'paragraph',
        content: 'Procedi in modo incrementale: aggiungi una regola alla volta, testa la pagina interessata e controlla gli header di risposta con curl -I o gli strumenti di rete del browser. Per i redirect verifica i codici di stato e l\'assenza di catene usando servizi come httpstatus.io; per cache e compressione guarda gli header Cache-Control, Expires e Content-Encoding. In caso di refactoring massivi o migrazioni SEO, lavora in staging, prepara una redirect map e pianifica un monitoraggio post go-live con Search Console e log analysis.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Esempio di .htaccess "tipo" per produzione'
      },
      {
        type: 'paragraph',
        content: 'Questo esempio combina HTTPS forzato, canonicalizzazione, cache browser, compressione e una 404 personalizzata. Adattalo al tuo dominio e verifica la presenza dei moduli necessari (mod_rewrite, mod_expires, mod_headers, mod_deflate).'
      },
      {
        type: 'code',
        language: 'apache',
        content: `# Attiva mod_rewrite
<IfModule mod_rewrite.c>
RewriteEngine On
</IfModule>

# Canonical: forza HTTPS e www
<IfModule mod_rewrite.c>
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\\.tuosito\\.it$ [NC]
RewriteRule ^(.*)$ https://www.tuosito.it/$1 [L,R=301]
</IfModule>

# Sicurezza base
Options -Indexes

# Errori personalizzati
ErrorDocument 404 /404.html

# Cache browser
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/gif "access plus 1 year"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/svg+xml "access plus 1 year"
ExpiresByType text/css "access plus 1 month"
ExpiresByType application/javascript "access plus 1 month"
ExpiresByType text/html "access plus 1 hour"
</IfModule>

<IfModule mod_headers.c>
<FilesMatch "\\.(js|css|png|jpg|jpeg|gif|webp|svg|ico)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\\.(html|htm)$">
Header set Cache-Control "public, max-age=3600, must-revalidate"
</FilesMatch>
</IfModule>

# Compressione gzip
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css application/javascript application/json
</IfModule>`
      },
      {
        type: 'paragraph',
        content: 'Se stai ottimizzando siti con molto traffico o molte risorse statiche, abbina queste regole a versioning degli asset e a un CDN per benefici ulteriori su HTTP/2.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sul file .htaccess"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Dove si trova il file .htaccess?"
      },
      {
        "type": "paragraph",
        "content": "Nella root del sito (spesso public_html o htdocs). Su WordPress è nella stessa cartella del file wp-config.php. Se non lo vedi, attiva la visualizzazione dei file nascosti nel file manager o nel client FTP."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Che differenza c'è tra redirect 301 e 302?"
      },
      {
        "type": "paragraph",
        "content": "Il 301 è definitivo e consolida il valore SEO sul nuovo URL. Il 302 è temporaneo e va usato solo per transizioni brevi."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Perché dopo una modifica all'.htaccess il sito dà errore 500?"
      },
      {
        "type": "paragraph",
        "content": "Quasi sempre per una regola scritta male o un modulo del server non attivo. Ripristina la copia di backup del file e reintroduci le modifiche una alla volta, testando ogni passaggio."
      }
    ]
  },
  {
    slug: 'quale-sistema-e-il-migliore-per-creare-un-sito',
    image: '/images/quale-sistema-featured.png',
    title: 'Quale sistema è il migliore per creare un sito?',
    category: 'seo',
    subcategory: 'cms-framework',
    date: '2023-02-16',
    excerpt: 'La scelta è varia, anche perché non c\'è solo un modo per creare i siti. WordPress, Drupal, Joomla, e-commerce con Magento o Prestashop, sviluppo custom con React e Next.js.',
    content: '',
    sections: [
      {
        type: 'paragraph',
        content: 'Beh la scelta è varia, anche perché non c\'è solo un modo per creare i siti.'
      },
      {
        type: 'paragraph',
        content: 'Ci sono diversi CMS (Content Management System: cioè software che consentono di creare siti in maniera più semplice rispetto alla programmazione) tra cui scegliere, ognuno con i suoi punti di forza e di debolezza. Tantissimi siti vengono realizzati con WordPress (forse quello più utilizzato), ma non è raro vedere anche siti in Drupal e Joomla. Drupal sicuramente è un po\' più complesso e richiede un minimo di conoscenza di codice. Questo, però, permette di avere un sito altamente personalizzabile e configurabile. Quindi, alla fine, la risposta più scontata è anche la più vera, ovvero: dipende quello che l\'utente vuole.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Quale metodo per un e-commerce?'
      },
      {
        type: 'paragraph',
        content: 'Ci sono diversi metodi per creare un sito web e-commerce, ma in generale ci sono alcune linee guida che potresti seguire per assicurarti di creare un sito web funzionale e accattivante. Poi, certo, la parolina magica è dipende. Dipende se è un e-commerce grosso, medio, piccolo o single product. Sì, anche gli e-commerce per un singolo prodotto esistono e, se creati in maniera adeguata, danno ottimi risultati. Io stesso ho creato un e-commerce con solo una bottiglia di olio calabrese, ma l\'azienda vendette tantissimo perché, oltre ad avere qualità ottime ed essere coltivato a 400 metri s.l.m., il sito rispettava tutte le caratteristiche della SEO tecnica ed in più, l\'azienda aprì un piccolo blog all\'interno di esso, dove contenuti freschi, autorevoli, aggiornati, venivano aggiunti ogni giorno. Ovviamente, non potei pensare di aprire un e-commerce per un singolo prodotto utilizzando un\'infrastruttura estremamente complessa come ad esempio Magento. Utilizzai semplicemente il CMS WordPress + Woocommerce (il plugin che permette di rendere il sito WordPress un e-commerce aggiungendo metodi di pagamento, aggiunta di prodotti, metodi di spedizione ecc…). Cosa diversa quando ebbi a che fare con un sito come "Farmacia del sorriso", dove i farmaci erano migliaia e migliaia. Infatti non sviluppai il sito io, ma il titolare della farmacia delegò un esperto sviluppatore affinché creasse la struttura per ospitare quel numero enorme di prodotti da vendere.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Meglio Magento o Prestashop?'
      },
      {
        type: 'paragraph',
        content: 'Mi ripeto: dipende dalle esigenze. Per dirla in breve, Magento è un colosso per e-commerce molto grossi, sia in termini di prodotti che in quantità di traffico sul sito. Prestashop potrebbe essere utile per negozi di media entità. L\'interfaccia gestionale per chi deve mettere mano al sito, è più semplice così come quella utente: molto intuitiva. I moduli (un po\' come i plugin di WordPress) e temi disponibili per personalizzare il tuo negozio. Insomma, se hai un negozio non troppo grosso e non hai budget per assumere uno sviluppatore, Prestashop si "presta" molto di più.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Si può fare una buona SEO con Magento o Prestashop?'
      },
      {
        type: 'paragraph',
        content: 'Certo, soprattutto con Magento 2, gli sviluppatori della piattaforma hanno compreso l\'importanza di avere un CMS e non solo un gestionale e-commerce. Quindi anche per quanto riguarda la SEO, Magento offre tutte le soluzioni alle problematiche che affliggono i SEO quotidianamente: dall\'invio della sitemap alla riscrittura delle URL, dall\'inserimento dei meta tags all\'utilizzo dei canonical e così via. Così anche per Prestashop esistono vari moduli come Modulo Google Tag Manager Enhanced Ecommerce per configurare Tag Manager sul sito, o Modulo SEO EXPERT per l\'automatica compilazione dei meta tag. Ormai non esistono CMS che non prevedano moduli e plugin adatti per i motori di ricerca. Sarebbe semplicemente assurdo pensarlo nel 2023.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'E per aprire un blog quale metodo è il migliore?'
      },
      {
        type: 'paragraph',
        content: 'Sicuramente WordPress è il CMS più adatto. È sostanzialmente nato per creare blog. Ora ci si può creare un po\' di tutto, ma l\'ottimizzazione degli articoli rimane uno dei suoi punti più forti. WordPress, inoltre, dà ampio spazio a tutorial, articoli al suo interno che aiutano i novelli blogger ad ottimizzare i loro contenuti, dargli man forte a configurare un minimo i temi e plugin e come gestire in toto la piattaforma. Particolare sottovalutato è: la scelta dell\'hosting. Esso deve offrire servizi di qualità, ma soprattutto possedere eccellenti server. Ho visto molte volte siti in WordPress ottimamente performanti che però restituivano quasi continuamente errori 500, come il 508 perché le risorse del server erano sovraccariche. Questi errori non dovrebbero esistere, o quantomeno non così frequentemente. Questo naturalmente vale per i blog, gli e-commerce o qualsiasi altro sito che abbia un minimo di visitatori.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'È possibile fare siti senza utilizzare i CMS?'
      },
      {
        type: 'paragraph',
        content: 'Certo che è possibile, ma è una strada abbastanza ripida, costosa e richiede molto più tempo. Ma sì, è possibilissimo. Tra i linguaggi PHP, HTML e Javascript si possono sviluppare siti web altamente performanti e personalizzati fino al minimo dettaglio; cosa molto più faticosa con i CMS e i moduli/plugin, perché essendo sviluppati da programmatori esterni, offrono sicuramente soluzioni ottimali per le esigenze degli utenti, ma limitate. Se un responsabile di un\'azienda richiedesse troppe specifiche da personalizzare, probabilmente si dovrebbe ricorrere ad altri plugin e si appesantirebbe il sito, nonché rischiare di farli confliggere tra loro facendo "scazzare" il sito sia graficamente che sul piano delle funzionalità anche basiche.'
      },
      {
        type: 'paragraph',
        content: 'Ci sono framework orientati agli eventi o agli oggetti come Python o Javascript che, al loro interno, possiedono delle librerie (una specie di plugin dei CMS) ed una volta configurate, rendono i siti web perfettamente funzionanti in ogni minimo aspetto.'
      },
      {
        type: 'paragraph',
        content: 'Poi ci sono i siti web serverless che prevedono l\'utilizzo di servizi di cloud computing come AWS Lambda. Sono adatti più che altro per sviluppare applicazioni senza preoccuparsi delle problematiche relative ai server la cui gestione è completamente affidata ai servizi di cloud computing.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Cos\'è React?'
      },
      {
        type: 'paragraph',
        content: 'React è un framework Javascript per creare interfacce utenti molto potente, infatti rende i siti estremamente veloci e reattivi grazie ai suoi componenti. Ma ho voluto dedicare un paragrafo a questo framework (molto utilizzato da un\'infinità di sviluppatori) per una ragione molto precisa: se non è configurato bene, i siti web potrebbero ricevere un danno infinito alla loro visibilità sui motori di ricerca. Questo perché? Perché storicamente Javascript e la SEO hanno un rapporto un po\' conflittuale.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Javascript e la SEO: una storia di odio e amore'
      },
      {
        type: 'paragraph',
        content: 'Il problema del rapporto tra la SEO e il linguaggio Javascript è rappresentato dal Rendering: ossia quando un browser web scarica il codice Javascript di una pagina web. I vantaggi di questa opzione (che molto spesso è di default) sono: minor carico sul server e funzionalità del sito che vengono eseguite sul dispositivo specifico (smartphone, tablet, pc ecc…) senza che la pagina abbia bisogno di ricaricarsi. Quindi sicuramente la velocità è uno dei fattori che contribuiscono all\'esperienza utente su quella pagina web. Purtroppo non possiamo dire la stessa cosa dei crawlers dei motori di ricerca (ovvero i software dei motori di ricerca che analizzano le pagine web). Google bot ad esempio, eseguendo un rendering di una pagina lato client, non vede l\'HTML della pagina con tutte le specifiche e i meta tag aggiunti dai SEO o i webmasters di quei siti, ma vede soltanto una porzione di codice, molte volte, "striminzita". E il resto dov\'è? Sul server web. In sostanza i motori di ricerca rimangono a stomaco vuoto e l\'indicizzazione delle pagine non avviene o avviene con molta difficoltà/in ritardo.'
      },
      {
        type: 'image',
        src: '/images/googlebot-crawl-render.png',
        alt: 'Come Googlebot scansiona, renderizza e indicizza un sito: coda di scansione, crawler, elaborazione, rendering e indice'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Che fare?'
      },
      {
        type: 'paragraph',
        content: 'Ma se allora l\'HTML è rimasto sul server web, non si possono mandare i crawler dei motori di ricerca sui server web invece che rimanere sul browser, così leggono per bene tutto ciò che contengono le pagine web? Sì, ed è una delle soluzioni ottimali. Oltre quindi a riuscire a leggere l\'HTML completo, questa operazione, chiamata appunto "rendering lato server" fa sì che il crawler legga tutto prima che il browser riceva una risposta. Quindi, sempre in termini SEO, i Core Web Vitals (ossia le metriche che valutano la velocità e la stabilità del layout delle pagine web), esultano!'
      },
      {
        type: 'paragraph',
        content: 'Ad esempio è possibile utilizzare un altro framework chiamato: Next.js, il quale, appunto, riesce a far eseguire la scansione dei javascript sul server web ai crawler dei motori di ricerca i quali possono accedere alla versione pre-renderizzata della pagina e indicizzarla correttamente, garantendo che il contenuto della pagina sia disponibile per la ricerca.Next.js fornisce anche funzionalità SEO specifiche, come il supporto per meta tag personalizzati e URL SEO-friendly, la generazione di mappe del sito XML e il supporto delle funzionalità di Open Graph e Twitter Card per migliorare la condivisione sui social media.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Conclusione'
      },
      {
        type: 'paragraph',
        content: 'Abbiamo parlato un po\' del framework Next.js, ma è bene essere chiari: In generale, qualsiasi framework o libreria JavaScript che utilizza il rendering lato client (client-side rendering) può causare problemi SEO. Questo perché, ripeto, i motori di ricerca spesso non riescono a eseguire il rendering del codice JavaScript e quindi non sono in grado di indicizzare completamente il contenuto della pagina web.'
      },
      {
        type: 'paragraph',
        content: 'Ad esempio: Angular, Vue.js, Ember.js, Backbone.js ecc…'
      },
      {
        type: 'paragraph',
        content: 'Come si è visto, le strade delle creazioni di siti sono infinite e sarebbe solo una follia elencarle in un articolo. Ci vorrebbero manuali e manuali (anzi già ci sono). Poi, come al solito, dipende dalla complessità del progetto che si intende realizzare. Progetti più semplici come un blog o un piccolo e-commerce, richiedono l\'intervento di un webmaster che sappia lavorare con i CMS. Altro conto è sviluppare un backend "gestionale" completamente personalizzato e un frontend che supporti alcune specifiche funzionalità per gli utenti. E in questi casi, mi spiace dirlo, ma bisognerebbe fare un investimento serio….molto serio.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti su CMS e framework"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Qual è il CMS migliore per un blog?"
      },
      {
        "type": "paragraph",
        "content": "WordPress: è nato per i blog e l'ottimizzazione degli articoli resta uno dei suoi punti di forza. Conta molto anche l'hosting, che deve reggere il traffico senza errori 5xx."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Meglio Magento o PrestaShop per un e-commerce?"
      },
      {
        "type": "paragraph",
        "content": "Dipende dalle dimensioni. Magento è pensato per e-commerce molto grandi, per numero di prodotti e traffico. PrestaShop è più semplice da gestire e adatto a negozi di media entità."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "I siti in React o JavaScript hanno problemi con la SEO?"
      },
      {
        "type": "paragraph",
        "content": "Possono averli se il contenuto viene generato solo nel browser: i motori di ricerca faticano o tardano a vederlo. Il rendering lato server, per esempio con Next.js, consegna ai crawler l'HTML completo della pagina."
      }
    ]
  },
  {
    slug: 'skag-vs-stag-levoluzione-della-struttura-delle-campagne-google-ads-e-perche-non-puoi-piu-ignorarla',
    image: '/images/skag-vs-stag-featured.jpeg',
    title: 'SKAG vs STAG: L\'evoluzione della struttura delle campagne Google Ads e perché non puoi più ignorarla',
    category: 'google-ads',
    date: '2025-12-13',
    excerpt: 'Il panorama del PPC è cambiato drasticamente. Le SKAG (Single Keyword Ad Groups) hanno dominato per anni, ma oggi i professionisti devono confrontarsi con le STAG (Single Theme Ad Groups).',
    content: '',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Che cosa sono le SKAG (Single Keyword Ad Groups)?'
      },
      {
        type: 'paragraph',
        content: 'Per anni, la struttura SKAG (Single Keyword Ad Groups) è stata il Santo Graal per ogni PPC Specialist. Come suggerisce il nome, questa tecnica prevedeva la creazione di un Gruppo di Annunci per ogni singola parola chiave.'
      },
      {
        type: 'paragraph',
        content: 'L\'idea era semplice ma potente:'
      },
      {
        type: 'list',
        items: [
          'Hai la parola chiave "scarpe da corsa rosse".',
          'Crei un gruppo di annunci chiamato "Scarpe da corsa rosse".',
          'All\'interno inserisci solo quella keyword in corrispondenza esatta (Exact Match), a frase (Phrase) e modificatore generico (BMM).',
          'Crei un annuncio che contiene esattamente "Scarpe da corsa rosse" nel titolo e nella descrizione.'
        ]
      },
      {
        type: 'heading',
        level: 3,
        content: 'Perché le SKAG funzionavano così bene in passato?'
      },
      {
        type: 'paragraph',
        content: 'Fino al 2018 circa, le SKAG garantivano un livello di rilevanza imbattibile. Se un utente cercava una keyword specifica, il tuo annuncio rispondeva a specchio. Questo portava a due enormi vantaggi:'
      },
      {
        type: 'list',
        items: [
          'CTR (Click-Through Rate) Elevatissimo: L\'utente vedeva esattamente ciò che aveva cercato.',
          'Punteggio di Qualità (Quality Score) alle stelle: Google premiava la coerenza tra query, keyword, annuncio e landing page con CPC più bassi.'
        ]
      },
      {
        type: 'paragraph',
        content: 'Era un\'epoca di micro-management. Tuttavia, questa struttura creava account enormi, con migliaia di gruppi di annunci, difficili da gestire ma estremamente precisi.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Il declino delle SKAG: Cosa è cambiato in Google Ads?'
      },
      {
        type: 'paragraph',
        content: 'La morte delle SKAG non è avvenuta in un giorno, ma è stata causata da una serie di aggiornamenti algoritmici di Google volti a favorire l\'automazione.'
      },
      {
        type: 'paragraph',
        content: 'Il colpo di grazia è arrivato con l\'evoluzione delle corrispondenze delle parole chiave. Un tempo, la "corrispondenza esatta" significava davvero esatta. Oggi non è più così. Google ha introdotto il concetto di Varianti Simili (Close Variants).'
      },
      {
        type: 'paragraph',
        content: 'Oggi, se la tua keyword è [servizi idraulico], il tuo annuncio potrebbe attivarsi anche per "idraulico vicino a me" o "riparazione tubi". Questo significa che la precisione millimetrica delle SKAG è diventata ridondante: le keyword di gruppi diversi hanno iniziato a competere tra loro (cannibalizzazione), creando confusione nell\'account.'
      },
      {
        type: 'paragraph',
        content: 'Inoltre, con l\'arrivo degli Annunci Adattabili della Rete di Ricerca (RSA) e dello Smart Bidding, Google ha bisogno di dati. Le SKAG frammentano i dati in piccoli silos; questo "affama" l\'algoritmo, impedendogli di ottimizzare le conversioni in modo efficace.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Benvenuti nell\'era delle STAG (Single Theme Ad Groups)'
      },
      {
        type: 'paragraph',
        content: 'Qui entra in gioco la struttura STAG (Single Theme Ad Groups). Invece di isolare le parole chiave, le raggruppiamo per temi o intenti di ricerca.'
      },
      {
        type: 'paragraph',
        content: 'In una struttura STAG, un gruppo di annunci non ruota attorno a una singola sintassi, ma attorno a un concetto.'
      },
      {
        type: 'paragraph',
        content: 'Esempio pratico:'
      },
      {
        type: 'list',
        items: [
          'Tema: Scarpe da running Nike',
          'Keywords nel gruppo: "scarpe running nike", "prezzo scarpe nike corsa", "migliori scarpe nike per correre".'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Perché le STAG sono fondamentali oggi?'
      },
      {
        type: 'paragraph',
        content: 'L\'approccio STAG è progettato per nutrire l\'algoritmo di Google. Raggruppando da 5 a 20 parole chiave tematicamente simili nello stesso gruppo, permettiamo al sistema di accumulare un volume di dati (impressioni e conversioni) sufficiente per far funzionare lo Smart Bidding (come il CPA Target o il ROAS Target).'
      },
      {
        type: 'paragraph',
        content: 'Ecco i vantaggi principali delle STAG nel moderno digital marketing:'
      },
      {
        type: 'list',
        items: [
          'Consolidamento dei dati: L\'algoritmo impara più velocemente quali utenti convertono.',
          'Gestione semplificata: Meno gruppi di annunci significano un account più pulito e facile da analizzare.',
          'Adattabilità: Gli annunci RSA possono testare diverse combinazioni di titoli e descrizioni per coprire tutte le varianti del tema, senza dover creare annunci specifici per ogni singola query.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'SKAG vs STAG: Le differenze principali a confronto'
      },
      {
        type: 'paragraph',
        content: 'Per visualizzare meglio il cambiamento, ecco un confronto diretto tra le due filosofie di gestione PPC:'
      },
      {
        type: 'list',
        items: [
          'Granularità: La SKAG punta alla massima granularità (1 keyword = 1 gruppo). La STAG punta alla coerenza tematica (1 tema = 1 gruppo).',
          'Tempo di gestione: Le SKAG richiedono ore di gestione per le negative keywords e l\'ottimizzazione delle bid manuali. Le STAG si affidano maggiormente all\'automazione, liberando tempo per la strategia.',
          'Tipo di Annunci: Le SKAG erano perfette per i vecchi annunci di testo espansi (ETA). Le STAG sono native per gli annunci adattabili (RSA).',
          'KPI focus: Le SKAG si concentravano su CTR e Quality Score. Le STAG si concentrano su Conversion Rate e CPA/ROAS.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'L\'evoluzione estrema: Hagakure e la semplificazione'
      },
      {
        type: 'paragraph',
        content: 'Parlando di STAG, è impossibile non citare il metodo Hagakure. Questa è un\'evoluzione ancora più radicale della struttura STAG. La struttura Hagakure suggerisce di strutturare l\'account basandosi quasi esclusivamente sulle URL di destinazione e sui volumi di dati, utilizzando spesso la corrispondenza generica (Broad Match) abbinata allo Smart Bidding.'
      },
      {
        type: 'paragraph',
        content: 'Mentre le STAG mantengono ancora una distinzione semantica precisa, Hagakure spinge l\'automazione al limite, raggruppando tutto ciò che condivide la stessa landing page e lo stesso obiettivo di business. Per molti inserzionisti, il passaggio da SKAG a STAG è il primo passo naturale verso questa modernizzazione.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come passare da SKAG a STAG senza perdere soldi'
      },
      {
        type: 'paragraph',
        content: 'Se hai un account storico strutturato in SKAG che performa ancora decentemente, non distruggerlo dall\'oggi al domani. La transizione deve essere graduale.'
      },
      {
        type: 'paragraph',
        content: 'Ecco una mini-guida How to per la migrazione:'
      },
      {
        type: 'list',
        items: [
          'Analisi dei Termini di Ricerca: Guarda quali query attivano realmente i tuoi annunci. Noterai molte sovrapposizioni tra le tue SKAG.',
          'Identifica i Top Performer: Prendi i gruppi di annunci con più volume e conversioni. Questi saranno i "genitori" dei tuoi nuovi gruppi tematici.',
          'Accorpamento: Metti in pausa le SKAG a basso volume e sposta le loro keyword (o varianti più ampie) nei gruppi "genitori" identificati al punto 2.',
          'Test degli Annunci: Assicurati che gli annunci nel nuovo gruppo STAG siano abbastanza generici da coprire il tema, ma abbastanza specifici da mantenere un buon CTR. Usa l\'inserimento dinamico delle parole chiave (DKI) se necessario.',
          'Monitoraggio del Quality Score: Inizialmente potresti vedere un leggero calo nella rilevanza, ma se il tasso di conversione regge o migliora grazie all\'automazione, sei sulla strada giusta.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Qual è la scelta giusta per il 2026 e oltre?'
      },
      {
        type: 'paragraph',
        content: 'La battaglia SKAG vs STAG ha un chiaro vincitore nell\'ecosistema attuale di Google Ads: STAG.'
      },
      {
        type: 'paragraph',
        content: 'Continuare a forzare una struttura SKAG oggi significa combattere contro l\'algoritmo invece di sfruttarlo a proprio vantaggio. La rigidità non paga più; la flessibilità e la capacità di fornire dati all\'IA sono le nuove chiavi del successo.'
      },
      {
        type: 'paragraph',
        content: 'Tuttavia, il digital marketing non è mai bianco o nero. In nicchie molto specifiche, con volumi bassissimi e CPC altissimi (es. settori B2B legali o industriali), un approccio ibrido o simil-SKAG per le keyword "money" potrebbe ancora avere senso per mantenere il controllo assoluto del budget.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti su SKAG e STAG"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Le SKAG funzionano ancora su Google Ads?"
      },
      {
        "type": "paragraph",
        "content": "In generale no. Con le varianti simili anche la corrispondenza esatta intercetta query diverse, e le SKAG frammentano i dati di cui lo Smart Bidding ha bisogno. Possono avere ancora senso in nicchie con volumi bassissimi e CPC molto alti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quante keyword mettere in un gruppo di annunci STAG?"
      },
      {
        "type": "paragraph",
        "content": "Indicativamente da 5 a 20 parole chiave dello stesso tema o intento di ricerca, così il gruppo accumula abbastanza dati per far lavorare le strategie di offerta automatiche."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come passo da SKAG a STAG senza perdere soldi?"
      },
      {
        "type": "paragraph",
        "content": "Gradualmente: analizza i termini di ricerca, individua i gruppi con più volume e conversioni, accorpa lì le keyword dei gruppi più piccoli e tieni d'occhio tasso di conversione e costo per conversione durante la transizione."
      }
    ]
  },
  {
    slug: 'dpa-per-le-meta-ads',
    title: 'DPA per le Meta Ads',
    category: 'meta-ads',
    subcategory: 'strategie-meta-ads',
    image: '/images/dpa-featured.png',
    date: '2023-05-29',
    excerpt: 'Prima di parlare di inserzioni dinamiche e remarketing, è necessaria un\'introduzione al catalogo prodotti su Facebook.',
    content: '',
    sections: [
      {
        type: 'paragraph',
        content: 'Prima di parlare di inserzioni dinamiche e remarketing, è necessaria un\'introduzione al catalogo prodotti su Facebook.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come creare un catalogo prodotti?'
      },
      {
        type: 'paragraph',
        content: 'Hai mai sentito parlare di Business Manager? Se la risposta è "no", male, molto male. È lo strumento fondamentale per settare ed analizzare una serie di risorse per Facebook ed Instagram: dalle audience, al pixel, agli account pubblicitari. Se si vuole davvero fare marketing sui social, è imprescindibile averlo. Una volta creato il Business Manager, clicca sulle 3 linee, le quali apriranno il menù dove troverai tutti gli strumenti e da lì vai su "Gestore delle vendite"'
      },
      {
        type: 'image',
        src: '/images/dpa-catalogo-business-manager.png',
        alt: 'DPA Meta Ads: menu del Business Manager con la voce Gestore delle vendite per creare il catalogo'
      },
      {
        type: 'paragraph',
        content: 'Nella schermata centrale ti apparirà un bel bottone blu "Aggiungi catalogo" e, una volta entrato nella sezione, dovrai selezionare il tipo di catalogo. Se hai un e-commerce, ovviamente, sceglierai quella soluzione.'
      },
      {
        type: 'image',
        src: '/images/dpa-tipo-catalogo.png',
        alt: 'DPA Meta Ads: scelta del tipo di catalogo e-commerce nel Gestore delle vendite'
      },
      {
        type: 'paragraph',
        content: 'Per quanto riguarda il metodo di caricamento, ti consiglio di scegliere l\'opzione "Carica le informazioni sui prodotti". Le piattaforme partner presentano molto spesso dei bug all\'interno dei plugin che consigliano e molte volte, quindi, non funzionano. Dai il nome al tuo catalogo e premi "Crea"!'
      },
      {
        type: 'image',
        src: '/images/dpa-impostazioni-catalogo.png',
        alt: 'DPA Meta Ads: impostazioni del catalogo prodotti Meta'
      },
      {
        type: 'paragraph',
        content: 'Perfetto, il catalogo è stato creato. Manca la cosa più importate: l\'inserimento dei prodotti. Ne hai pochi? Tipo 5-10 o una roba del genere? Puoi caricarli manualmente. Come?'
      },
      {
        type: 'paragraph',
        content: 'Nella schermata "Gestore delle vendite", nella barra a destra, all\'interno della sezione "Catalogo", clicca su "Origini dei dati" e subito dopo su "Manuale"'
      },
      {
        type: 'image',
        src: '/images/dpa-articoli-catalogo.png',
        alt: 'DPA Meta Ads: caricamento degli articoli nel catalogo prodotti Meta'
      },
      {
        type: 'paragraph',
        content: 'Compila tutti i campi: titolo, descrizione, link al sito web, prezzo, prezzo promozionale ecc…Alla fine, clicca su "Nuovo articolo" per aggiungere un ulteriore prodotto e compili di nuovo tutti i campi.'
      },
      {
        type: 'image',
        src: '/images/dpa-campi-catalogo.png',
        alt: 'DPA Meta Ads: campi degli articoli del catalogo prodotti Meta'
      },
      {
        type: 'paragraph',
        content: 'C\'è un altro modo per poter caricare i propri prodotti e non dover ogni volta apportare le modifiche a mano.'
      },
      {
        type: 'paragraph',
        content: 'Tornando alla schermata di "Origini dei dati", puoi scegliere l\'opzione "Elenco di dati". Nella nuova schermata, scegliendo il "Feed programmato", i prodotti si aggiorneranno automaticamente dal sito, quindi nel catalogo non dovrai toccare nulla. Se utilizzi un CMS come WordPress + Woocommerce, ti sarà facile scaricare un plugin come "Product Feed Pro", creare un feed da lì e collegarlo al catalogo Meta. Allo stesso modo, se utilizzi Magento, dovrai scaricare un\'estensione come "Facebook Catalog Product Feed" e collegare anch\'esso al catalogo. Stessa cosa con Shopify, attraverso "Facebook Product Feed (di Flexify)".'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come impostare una campagna DPA'
      },
      {
        type: 'paragraph',
        content: 'Con l\'avvento di Meta, anche su Ads Manager è cambiato qualcosa. Ad esempio, ciò che una volta era chiamato CBO (ovvero l\'impostazione di lasciar decidere l\'algoritmo di Meta su quali adset spendere il maggior budget, dopo aver inserito l\'importo totale a livello di campagna), ora prende il nome di: Budget della campagna Advantage +.'
      },
      {
        type: 'paragraph',
        content: 'Così come, troverai, sempre nella configurazione della campagna, una spunta: "Catalogo". Attivala!'
      },
      {
        type: 'image',
        src: '/images/dpa-catalogo-attivazione.png',
        alt: 'DPA Meta Ads: attivazione del catalogo prodotti Meta'
      },
      {
        type: 'paragraph',
        content: 'Andando avanti, nel gruppo di annunci, nella sezione "Pubblico", dovrai scegliere tra due tipi fi target: chi non ha mai interagito con il tuo sito o chi, invece, ha compiuto un\'azione nel tuo e-commerce:'
      },
      {
        type: 'image',
        src: '/images/dpa-retargeting-pubblico.png',
        alt: 'DPA Meta Ads: pubblico di retargeting basato sul catalogo prodotti'
      },
      {
        type: 'paragraph',
        content: 'Per creare le DPA, ovviamente, scegli la seconda opzione.'
      },
      {
        type: 'paragraph',
        content: 'Immediatamente dopo aver scelto il pubblico che ha già interagito con i tuoi prodotti, dovrai scegliere una tra le seguenti opzioni di azioni:'
      },
      {
        type: 'image',
        src: '/images/dpa-eventi-retargeting.png',
        alt: 'DPA Meta Ads: eventi del pixel usati per il retargeting dinamico'
      },
      {
        type: 'paragraph',
        content: 'Non sarò certo io a dirti quale sia la migliore soluzione, perché ogni caso è un caso a sé. Valuta tu quale sia l\'opzione più pertinente per quella campagna. Ad esempio, se hai un piccolo e-commerce, potresti scegliere la prima perché racchiude tutti gli utenti del tuo sito che hanno visualizzato i tuoi prodotti e aggiunti al carrello. Se invece hai tante visite sul tuo store, potresti semplicemente escludere gli altri e tenere in considerazione chi ha aggiunto al carrello i prodotti.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Gli insiemi di articoli nel catalogo'
      },
      {
        type: 'paragraph',
        content: 'Tornando al catalogo che hai creato precedentemente, puoi scegliere un insieme di prodotti da caricare successivamente per le inserzioni.'
      },
      {
        type: 'paragraph',
        content: 'Gestore delle vendite ⇒ Nome del catalogo ⇒ Insiemi (nella dashboard a sinistra).'
      },
      {
        type: 'paragraph',
        content: 'Lì potrai raggruppare i tuoi prodotti in base alle categorie (se sei un e-commerce di abbigliamento: tute, felpe, t-shirts, jeans ecc…).'
      },
      {
        type: 'paragraph',
        content: 'Per creare gli insiemi, clicca sul pulsante in alto verde "Crea insieme"'
      },
      {
        type: 'paragraph',
        content: 'Una volta finita l\'operazione ed avere a portata di mano le categorie di prodotti, puoi tornare in Ads manager e selezionare, questa volta a livello di ads, gli insiemi che vuoi promuovere:'
      },
      {
        type: 'image',
        src: '/images/dpa-insieme-catalogo.png',
        alt: 'DPA Meta Ads: scelta dell\'insieme di prodotti dal catalogo delle vendite'
      },
      {
        type: 'paragraph',
        content: 'Facile no?!'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sulle DPA di Meta"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa sono le DPA di Meta?"
      },
      {
        "type": "paragraph",
        "content": "Le DPA (Dynamic Product Ads) sono annunci creati in automatico dai dati del catalogo prodotti: nome, descrizione, prezzo e immagine. Mostrano a ogni utente i prodotti che ha visto o messo nel carrello sul tuo sito."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Serve un catalogo prodotti per fare le DPA?"
      },
      {
        "type": "paragraph",
        "content": "Sì. Il catalogo si crea nel Commerce Manager (il \"Gestore delle vendite\") e si può riempire a mano, se i prodotti sono pochi, oppure con un feed programmato che si aggiorna da solo dal sito."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Posso promuovere solo alcune categorie di prodotti?"
      },
      {
        "type": "paragraph",
        "content": "Sì, con gli insiemi di prodotti: nel catalogo raggruppi gli articoli per categoria e poi, a livello di inserzione, scegli quale insieme promuovere."
      }
    ]
  },
  {
    slug: 'le-creativita-dinamiche',
    title: 'Le creatività dinamiche',
    category: 'meta-ads',
    subcategory: 'creativita-meta-ads',
    image: '/images/creativita-dinamiche-featured.png',
    date: '2023-04-24',
    excerpt: 'Le creatività dinamiche permettono di testare automaticamente diverse combinazioni di elementi creativi per trovare la migliore performance.',
    content: '',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Cosa sono'
      },
      {
        type: 'paragraph',
        content: 'Se hai capito bene quale sia il tuo potenziale target di riferimento, allora le creatività dinamiche possono rivelarsi la scelta giusta. Si tratta di video e immagini che combinati con titoli, descrizioni, call to action, danno vita ad un mix di creatività che possono colpire su più angoli i tuoi potenziali clienti.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come attivarle?'
      },
      {
        type: 'paragraph',
        content: 'Su Ads Manager, a livello di adset, subito dopo la sezione il tipo di conversione, c\'è un riquadro con la spunta per attivare le creatività dinamiche:'
      },
      {
        type: 'image',
        src: '/images/dynamic-creativita.png',
        alt: 'Creatività dinamiche Meta Ads: opzione attiva a livello di inserzione'
      },
      {
        type: 'paragraph',
        content: 'Una volta attivata, a livello di ads, si possono attivare: 10 immagini o video, 5 copy, 5 headline, 5 description e 5 cta.'
      },
      {
        type: 'paragraph',
        content: 'Nella sezione "Creatività dell\'inserzione", controlla se è spuntata l\'opzione "Ottimizza la creatività per ogni persona".'
      },
      {
        type: 'image',
        src: '/images/persona-ottimizzazione.png',
        alt: 'Creatività dinamiche Meta Ads: opzione Ottimizza la creatività per ogni persona attiva'
      },
      {
        type: 'paragraph',
        content: 'Le ottimizzazioni possibili, seguendo il testo ufficiale di Meta sono:'
      },
      {
        type: 'paragraph',
        content: 'Applicare una serie di miglioramenti standard per ottimizzare le tue creatività dell\'inserzione.'
      },
      {
        type: 'paragraph',
        content: 'Applicare leggeri miglioramenti alle immagini o alle immagini di anteprima.'
      },
      {
        type: 'paragraph',
        content: 'Ampliare un\'immagine tramite il riempimento dello sfondo con colori e motivi corrispondenti'
      },
      {
        type: 'paragraph',
        content: 'Applicare un modello ai tuoi elementi creativi per Stories e feed.'
      },
      {
        type: 'paragraph',
        content: 'Creare un\'inserzione carosello di Stories basata su singoli titoli o immagini oppure sulle informazioni del catalogo prodotti.'
      },
      {
        type: 'paragraph',
        content: 'Scegliere la velocità di riproduzione dei video con l\'audio disattivato.'
      },
      {
        type: 'paragraph',
        content: 'Aggiungere movimento per suggerire la profondità nelle immagini o per richiamare l\'attenzione sul testo.'
      },
      {
        type: 'paragraph',
        content: 'Creare video da immagini.'
      },
      {
        type: 'paragraph',
        content: 'Per video più lunghi di 30 secondi, mostrare agli utenti un breve clip di una qualsiasi parte del video per suscitare interesse prima di riprodurre il video completo'
      },
      {
        type: 'paragraph',
        content: 'Selezionare le canzoni di accompagnamento in base al contenuto della tua inserzione, quando possibile.'
      },
      {
        type: 'paragraph',
        content: 'Selezionare ed evidenziare espressioni o frasi chiave del testo che fornisci'
      },
      {
        type: 'paragraph',
        content: 'Aggiunta di emoji correlate al tuo testo'
      },
      {
        type: 'paragraph',
        content: 'Ottimizzare la destinazione dell\'inserzione tra il tuo sito web e il tuo shop su Facebook o Instagram.'
      },
      {
        type: 'paragraph',
        content: 'Mostrare agli utenti di Instagram alcuni commenti sul tuo prodotto o sulla tua azienda che potrebbero essere pertinenti per loro'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Vantaggi di attivare le creatività dinamiche per singola persona'
      },
      {
        type: 'paragraph',
        content: 'Innanzitutto il vantaggio principale è rappresentato dal fatto che quando l\'algoritmo di Meta individua un utente realmente interessato ad una particolare combinazione di elementi dell\'ad, non se lo lascia scappare. La frequenza di visualizzazione dell\'annuncio potrebbe anche alzarsi un tantino, ma evidentemente, Meta ritiene, in base ai pattern di comportamento, che quell\'utente sarà più portato ad eseguire quella specifica azione in base ai tuoi obiettivi impostati nella campagna.'
      },
      {
        type: 'paragraph',
        content: 'Quindi, il secondo vantaggio è, di conseguenza, la naturale scrematura del target non interessato. Verrà colpito il pubblico giusto al momento giusto con un messaggio personalizzato e pertinente.'
      },
      {
        type: 'paragraph',
        content: 'Naturalmente se vuoi avere il controllo pieno di ogni ad dell\'adset, con i copy, le immagini/video, i titoli, le descrizioni e le cta univoche senza il mix degli elementi affidato all\'algoritmo, conviene non attivare le creatività dinamiche.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come misurare quali inserzioni stiano funzionando meglio delle altre?'
      },
      {
        type: 'paragraph',
        content: 'In Ads Manager accanto alla scelta delle colonne, c\'è il menù a tendina chiamato "Dettagli". Puoi cliccare lì e scegliere poi "In base alla risorsa delle creatività dinamiche". Ed eccoti tutte le combinazioni generate da Meta con i loro KPI. Così hai tutto a portata di mano e decidere, eventualmente, di spegnerne alcune e rinforzarne altre. Cercare di scalare insomma.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Le DABA e le DPA'
      },
      {
        type: 'paragraph',
        content: 'Le creatività dinamiche possono far parte di alcune strategie più ampie, ovvero accorpate ad una scelta di pubblico. Le DABA (Dynamic ads for broad audience) sono un tipo di campagna molto potente che consente all\'algoritmo di Meta di riuscire a catturare gli interessi degli utenti in base alle creatività messe in campo dal tuo Meta ads specialist. Di solito in questo caso, per quanto riguarda il pubblico, a livello di adset , non vengono inseriscono interessi, dati demografici o comportamenti. Si lascia tutto vuoto e si gioca tutto sul piano delle ads con i Testi principali informativi ed accattivanti. Ottimizzati i copy delle ads, sarà cura dell\'algoritmo andare a scovare il target potenzialmente interessato che possa compiere l\'evento principale scelto come obiettivo della campagna. Quando si parla di Web semantico, questo è uno di quei casi. Come dice uno dei principali esperti di Meta'
      },
      {
        type: 'paragraph',
        content: '"Vuoi davvero insegnare a Facebook ed Instagram quali sono i reali interessi degli utenti?"'
      },
      {
        type: 'paragraph',
        content: 'In sostanza: crea dei buoni copy che indirizzino l\'algoritmo a capire quali pattern di comportamento andare a scegliere e non preoccuparti.'
      },
      {
        type: 'paragraph',
        content: 'Per quanto riguarda, invece le DPA (Dynamic product ads), come puoi ben capire, sono rivolte principalmente agli e-commerce. Utilissime se hai un negozio online o un catalogo Meta e vuoi fare una campagna di remarketing: Le DPA sfruttano i dati dei prodotti che hai caricato su Facebook, come il nome del prodotto, la descrizione, il prezzo e l\'immagine, per creare annunci automatici e altamente rilevanti per gli utenti. Quando un utente visita il tuo sito web o interagisce con i tuoi prodotti, Facebook tiene traccia di tali azioni e può mostrare gli annunci dei prodotti che hanno suscitato interesse in quel particolare utente.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sulle creatività dinamiche"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa sono le creatività dinamiche su Meta Ads?"
      },
      {
        "type": "paragraph",
        "content": "Sono combinazioni automatiche di immagini o video, testi, titoli, descrizioni e call to action: Meta le mescola e mostra a ogni persona la combinazione che ritiene più efficace."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quando conviene non attivarle?"
      },
      {
        "type": "paragraph",
        "content": "Quando vuoi il controllo pieno su ogni inserzione, con testi, immagini e call to action fissi e abbinati come decidi tu, senza lasciare il mix all'algoritmo."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come vedo quale combinazione funziona meglio?"
      },
      {
        "type": "paragraph",
        "content": "In Gestione inserzioni, dal menu \"Dettagli\" accanto alle colonne, scegli la suddivisione \"In base alla risorsa delle creatività dinamiche\": vedi le combinazioni generate con i rispettivi risultati."
      }
    ]
  },
  {
    slug: 'come-gestire-i-contenuti-copiati-e-duplicati-del-tuo-sito',
    title: 'Come gestire i contenuti copiati e duplicati del tuo sito',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2023-04-08',
    excerpt: 'I contenuti duplicati possono danneggiare la SEO del tuo sito. Scopri come gestirli correttamente.',
    image: '/images/contenuti-duplicati-featured.webp',
    content: '',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Indice dei contenuti'
      },
      {
        type: 'list',
        items: [
          'Perché sono considerati errori dai motori di ricerca?',
          'Se si apportano piccole modifiche al testi, riesco ad aggirare i motori di ricerca?',
          'I contenuti copiati, si possono posizionare meglio dell\'originale nei risultati di ricerca?',
          'I siti che copiano vengono puniti dai motori di ricerca?',
          'Perché gli altri copiano i miei contenuti?',
          'Come risolvere il problema di contenuti copiati?',
          'Invece, a cosa è dovuto l\'errore dei contenuti duplicati interni?',
          'Contenuti duplicati negli e-commerce',
          'Come scovare i contenuti duplicati o copiati?'
        ]
      },
      {
        type: 'paragraph',
        content: 'Innanzitutto occorre distinguere i due tipi di problemi: copiati e duplicati:'
      },
      {
        type: 'list',
        items: [
          'i contenuti copiati vengono eseguiti da un sito esterno che, arrivando sul tuo sito, copia l\'intera o una buona parta del testo di una pagina e lo incolla su quella del suo sito.',
          'i duplicati sono i testi che sono presenti sul tuo sito su due o più pagine completamente identiche.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Perché sono considerati errori dai motori di ricerca?'
      },
      {
        type: 'paragraph',
        content: 'Perché possono creare confusione negli algoritmi e nelle loro intelligenze artificiali i quali preferiscono trovare all\'interno dei siti, contenuti univoci e originali. Addirittura vanno un po\' in confusione quando ci sono due articoli simili che concorrono per la prima posizione in prima pagina nello stesso sito. Questo problema, invece, si chiama "cannibalizzazione". Non viene considerato un errore grave come possono essere, invece, i contenuti duplicati o copiati, ma anche lì bisognerebbe fare un po\' di pulizia di testi.'
      },
      {
        type: 'paragraph',
        content: 'In sostanza, più contenuti originali e unici per argomento si hanno, meglio è. Ovviamente, non farti prendere dal panico se stai riportando un articolo della Costituzione o un passo della Bibbia citandolo chiaramente. Il motore di ricerca sa benissimo che sono contenuti con un testo"non modificabile" i quali non possono subire variazioni. Quello che importa è il contesto in cui vengono inseriti. Deve essere unico e originale.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Se si apportano piccole modifiche al testi, riesco ad aggirare i motori di ricerca?'
      },
      {
        type: 'paragraph',
        content: 'Fino a qualche tempo fa, sì. Era possibile che gli algoritmi avessero difficoltà nel riconoscere un testo, sostanzialmente copiato, ma modificato. Ora, con i vari aggiornamenti dell\'algoritmo che si sono succeduti negli anni, e, soprattutto, grazie alla presenza dal 2019 dell\'intelligenza artificiale che ha portato alla rivoluzione di BERT e MUM (i due aggiornamenti dell\'algoritmo che si basano sul linguaggio naturale), i contenuti copiati ma modificati non hanno vita facile. Se prima era per alcuni una prassi consolidata che portava, in alcuni casi, qualche tipo di vantaggio, ora non più.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'I contenuti copiati, si possono posizionare meglio dell\'originale nei risultati di ricerca?'
      },
      {
        type: 'paragraph',
        content: 'Sì, in alcuni casi si è addirittura assistito ad un superamento di posizioni rispetto all\'originale. Può avvenire se, però, questo sito ha, in generale, delle informazioni aggiuntive ed è ritenuto da Google, comunque, un buon sito. Se, invece, è un sito spam che non fa altro che pubblicare articoli copiati e non ha un contenuto originale suo, dubito fortemente che possa accadere la situazione di superamento dell\'originale. Potrebbe succedere in 2 situazioni, a mio parere:'
      },
      {
        type: 'list',
        items: [
          'Tutti e due i siti, sono siti più volte penalizzati da Google per vari motivi e non offrono un\'esperienza utente adeguata e danno scarse o inadeguate risposte alle intenzioni di ricerca degli utenti',
          'Le parole chiavi e gli argomenti ricercati dagli utenti rientrano in SERP e settori per niente competitivi. Quindi, parlo di volumi di ricerca che si avvicinano allo 0.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'I siti che copiano vengono puniti dai motori di ricerca?'
      },
      {
        type: 'paragraph',
        content: 'Tendenzialmente se un sito ha ottimi contenuti, nuovi, aggiornati, autorevoli, di qualità, esaustivi e all\'improvviso comincia a pubblicare articoli palesemente presi da altri siti, è molto probabile che Google cominci a scaraventare le parole chiavi per cui è posizionato, nelle altre pagine di ricerca (dalla seconda in poi). Altro conto è, magari, se si copia un solo articolo. Lì si incorre in una penalizzazione che riguarda, appunto, quella singola pagina, che, probabilmente non vedrà mai la luce in cima alla SERP di Google. Ma se un sito nasce solo per riportare i testi di altri siti sul proprio, direi "Ma dove vuoi che vada?!".'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Perché gli altri copiano i miei contenuti?'
      },
      {
        type: 'paragraph',
        content: 'Beh probabilmente perché hai scritto un ottimi articolo e sei ben posizionato per qualche parola chiave ottima. Qualcuno che non conosce il funzionamento dei motori di ricerca, potrebbe capitare sul tuo sito e cliccare su "Seleziona tutto" e poi "Copia e incolla". Oppure c\'è uno scraper, ovvero una software progettato ad arte per estrapolare i testi di altri siti e inserirli nel proprio. Per tentare di evitarlo, è buona norma, ad esempio, sul sito:'
      },
      {
        type: 'list',
        items: [
          'fare uso di captcha,',
          'bloccare di IP sospetti,',
          'utilizzare sempre il protocollo HTTPS,',
          'avere un buon plugin anti-spam (ad esempio su WordPress il plugin Akismet può rivelarsi talvolta insufficiente),',
          'avere un\'area riservata per contenuti "premium" da accesso con password.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come risolvere il problema di contenuti copiati?'
      },
      {
        type: 'paragraph',
        content: 'Ovviamente, la cosa migliore e più immediata, è quella di contattare l\'admin del sito in questione chiedendo di rimuovere le pagine copiate entro tot giorni, intimando, altrimenti, di intervenire, successivamente, per vie legali. Se l\'admin non risponde o non intende rimuoverli, puoi utilizzare uno strumento di Google per la loro rimozione oppure utilizzare un altro strumento, sempre di Google, se qualcuno ha violato un tuo copyright.'
      },
      {
        type: 'paragraph',
        content: 'Stai tranquillo, perché anche se dovesse arrivare a te una denuncia o segnalazione di Google, ma tu sei sicuro che la tua pagina è l\'originale e non la copia, allora lo è anche Google, perché vede benissimo la data in cui sono state indicizzate le pagina. Da lì non si scappa. Non possono fregarti. È uno dei tanto vantaggi del digitale.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Invece, a cosa è dovuto l\'errore dei contenuti duplicati interni?'
      },
      {
        type: 'paragraph',
        content: 'Dipende da alcuni fattori, molte volte interni al sito. Se si tratta di WordPress o altri CMS si dovrebbe indagare su quali errori può portare il codice del tema oppure scovare il plugin che genera questo errore. Alcuni di essi, se mal configurati, possono creare delle URL con vari parametri (quindi con simboli strani come %&) che duplicano la pagina originale.'
      },
      {
        type: 'paragraph',
        content: 'È opportuno scegliere sempre dei temi e plugin di qualità e controllare sia gli aggiornamenti che le recensioni degli utenti, che siano sotto forma di voto (stellette) o con commenti testuali. Se, invece, siamo in presenza di un sito sviluppato in qualche linguaggio particolare, anche lì c\'è da indagare se, in un framework specifico, ci sia qualche errore javascript che, autonomamente, crea dei contenuti doppiati sul sito. Importantissimo, inoltre, controllare se esistano "copie" dello stesso sito.'
      },
      {
        type: 'paragraph',
        content: 'Per esempio può accadere che un sito abbia due versioni: una http e un\'altra https. Così come può avere sia il www che il non-www. In questo caso sarebbe opportuno fare un redirect di massa tramite l\'htaccess, se si utilizza il web server Apache o il file di configurazione se siamo in Nginx.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Contenuti duplicati negli e-commerce'
      },
      {
        type: 'paragraph',
        content: 'È molto frequente trovare nei siti e-commerce pagine duplicate che non fanno capire bene ai motori di ricerca quale sia la pagina più importante rispetto alle duplicate. Ad esempio, nelle pagine dei prodotti, se cambia l\'URL quando un utente attiva i filtri (cambiando il brand, il colore, le dimensioni o le altre features di quel prodotto) bisognerebbe comunicare a Google la pagina del prodotto "senza filtri" con il tag=canonical, comunicandogli che quella è la pagina madre e le altre sono le "figlie".'
      },
      {
        type: 'paragraph',
        content: 'Consiglio spassionato: mi è capitato di vedere più di una volta grossi e-commerce dove in pagine diverse c\'era lo stesso prodotto, ma cambiava solo il colore o la dimensione o la marca. Se il prodotto è lo stesso, tieni tutto su una stessa pagina e dai la possibilità agli utenti di spuntare le caselle dei vari filtri colore, dimensioni, brand ecc…'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come scovare i contenuti duplicati o copiati?'
      },
      {
        type: 'paragraph',
        content: 'Esistono vari tool online, come Siteliner o Copyscape che inserendo il link del tuo sito, ti restituiscono sia se hai contenuti duplicati all\'interno di esso, sia se sono stati plagiati e messi su altri siti. Oppure basta selezionare una porzione di testo su cui hai dei dubbi che possa essere stato sbattuto su siti terzi, copiarla e incollarla nella barra di ricerca del motore di ricerca con le virgolette.'
      },
      {
        type: 'paragraph',
        content: 'Hai avuto o hai problemi con i contenuti duplicati o copiati? Scrivimelo in un commento ⤵️'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti su contenuti copiati e duplicati"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Che differenza c'è tra contenuti copiati e duplicati?"
      },
      {
        "type": "paragraph",
        "content": "I contenuti copiati sono testi del tuo sito ripresi da un sito esterno. I duplicati sono testi identici presenti su due o più pagine del tuo stesso sito."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa faccio se un sito ha copiato i miei testi?"
      },
      {
        "type": "paragraph",
        "content": "Prima contatta il gestore del sito e chiedi la rimozione. Se non risponde, puoi segnalare la violazione del copyright a Google con lo strumento apposito."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come trovo i contenuti duplicati o copiati?"
      },
      {
        "type": "paragraph",
        "content": "Con tool come Siteliner (per i duplicati interni) e Copyscape (per le copie su altri siti). In alternativa, copia una frase del tuo testo e cercala su Google tra virgolette."
      }
    ]
  },
  {
    slug: 'url-rewriting',
    title: 'URL rewriting: come cambiare gli URL del sito senza fare redirect',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2023-04-08',
    excerpt: 'Impara a modificare gli URL del tuo sito mantenendo la SEO intatta.',
    content: '',
    image: '/images/url-rewriting-featured.png',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Cosa sono le pagine dinamiche'
      },
      {
        type: 'paragraph',
        content: 'Partiamo con la spiegazione degli url dinamici, ovvero quegli indirizzi di risorse che vengono generati con i linguaggi di programmazione lato server e che cambiano quando un utente digita parole da ricercare su Google. Un URL statico è:'
      },
      {
        type: 'code',
        language: 'text',
        content: 'https://perseo.biz/meta-ads-specialist/'
      },
      {
        type: 'paragraph',
        content: 'un URL dinamico potrebbe essere'
      },
      {
        type: 'code',
        language: 'text',
        content: 'https://perseo.biz/2304.php?id=20'
      },
      {
        type: 'paragraph',
        content: 'Come vedi ci sono caratteri e simboli strani che non fanno bene all\'indicizzazione nei motori di ricerca. Ad esempio il punto interrogativo che introduce una query strings. Una query string è una parte di un URL che assegna valori a parametri specificati. In altre parole, è una stringa di testo che segue il punto interrogativo in un URL e contiene coppie di chiavi e valori separati da un segno uguale.'
      },
      {
        type: 'paragraph',
        content: 'Sono molto comuni negli e-commerce quando clicchiamo, ad esempio, su un filtro per cambiare colore o dimensione ad un prodotto. Infatti un utente non chiede di cambiare pagina, ma essi vengono generati nella stessa. Per chi visualizza queste pagine, durante la propria navigazione, essi non rappresentano assolutamente un problema (molte volte neanche se ne accorgono che nella barra degli indirizzi siano stati aggiunti parametri e altri simboli), al contrario di quanto accade nei motori di ricerca.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Perché gli url dinamici possono rappresentare un problema per i motori di ricerca?'
      },
      {
        type: 'paragraph',
        content: 'Ci sono diversi motivi per cui gli URL dinamici possono rappresentare un problema per i motori di ricerca:'
      },
      {
        type: 'paragraph',
        content: 'Lunghezza e complessità: gli URL dinamici possono essere molto lunghi e complessi, con una serie di parametri, come abbiamo appena detto, separati da simboli come "?" e "&". Questo può rendere difficile la lettura e comprensione del percorso dell\'indirizzo per i motori di ricerca. Anche per gli utenti può essere frustrante, perché sono meno facili da ricordare.'
      },
      {
        type: 'paragraph',
        content: 'Contenuto duplicato: gli URL dinamici possono generare contenuto duplicato, poiché lo stesso contenuto può essere visualizzato su URL diversi che presentano una struttura ed un contenuto quasi identico tranne che per alcuni piccoli particolari (appunto: colore, dimensione, prezzo, ma la descrizione e informazioni rimangono le medesime). In genere, soprattutto negli e-commerce, si risolve inserendo un tag=canonical alla pagina prodotto principale.'
      },
      {
        type: 'paragraph',
        content: 'Crawl budget: i motori di ricerca, quando scansionano un sito, hanno un tempo limitato. Di conseguenza, succede molte volte, che non riescono a leggere tutti gli url del sito, ma solo alcuni di loro. Ovviamente, si dovrebbero preferire gli url importanti, ovvero le pagine o articoli. Ma se lo spider dei motori di ricerca "incontra" url dinamici, pieni di quesy strings o parametri strani, non indicizzerà correttamente il sito per come lo si vorrebbe e avrà, appunto, sprecato solo tempo per leggere risorse non importanti che non ci interessa indicizzare.'
      },
      {
        type: 'paragraph',
        content: 'Tuttavia, l\'URL rewriting può aiutare a risolvere questi problemi e migliorare l\'esperienza degli utenti e l\'indicizzazione del sito.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come funziona l\'url rewriting'
      },
      {
        type: 'paragraph',
        content: 'Sostanzialmente si dà una direttiva al server il quale dovrà reinterpretare gli indirizzi url. Quindi, ogni volta che avrà in input un indirizzo A (dinamico), in output dovrà uscire un indirizzo B che simula un url statico senza parametri.'
      },
      {
        type: 'paragraph',
        content: 'Esempio:'
      },
      {
        type: 'paragraph',
        content: 'Il server riceve la richiesta dal client generata dall\'utente con un url dinamico, come quella di un prodotto filtrato di un e-commerce'
      },
      {
        type: 'code',
        language: 'text',
        content: 'https://www.perseo.biz/prodotti.php?id=123'
      },
      {
        type: 'paragraph',
        content: 'In quel momento, il server la elabora internamente e la trasforma in qualcosa di simile'
      },
      {
        type: 'code',
        language: 'text',
        content: 'https://www.perseo.biz/prodotti/generatore-url-statici/'
      },
      {
        type: 'paragraph',
        content: 'Come si può vedere, l\'url statico non ha più la query string (il punto interrogativo) o l\'id del prodotto, ma riporta testualmente ed in maniera descrittiva il prodotto contenuto nel sito perseo.biz nella folder /prodotti/, ed è importantissimo per i motori di ricerca in quanto possono leggere le parole chiavi all\'interno del percorso url.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come si possono riscrivere gli URL?'
      },
      {
        type: 'paragraph',
        content: 'Utilizzando i web server, è possibile riscrivere gli URL di un sito. I web server più utilizzati al mondo sono due: Apache e Nginx.'
      },
      {
        type: 'paragraph',
        content: '1. Con Apache è necessario usare il modulo mod_rewrite che permette di definire regole di riscrittura degli URL nel file di configurazione ".htaccess". Esempio:'
      },
      {
        type: 'code',
        language: 'apache',
        content: `RewriteEngine On
RewriteRule ^vecchia-url$ nuova-url [L]`
      },
      {
        type: 'paragraph',
        content: 'La direttiva "RewriteEngine On" abilita il modulo di riscrittura degli URL, consentendo di definire regole di riscrittura degli URL.'
      },
      {
        type: 'paragraph',
        content: 'La seconda riga, invece,'
      },
      {
        type: 'code',
        language: 'text',
        content: '"RewriteRule ^vecchia-url$ nuova-url [L]"'
      },
      {
        type: 'paragraph',
        content: 'indica che quando l\'URL richiesto corrisponde a "^vecchia-url$" (cioè l\'URL inizia con "vecchia-url"), verrà riscritto in "nuova-url". La bandiera "[L]" indica di interrompere il processo di riscrittura dopo questa regola, quindi altre regole di riscrittura successive non saranno valutate.'
      },
      {
        type: 'paragraph',
        content: '2. Con Nginx basta usare la direttiva "rewrite" nel file di configurazione del server. Esempio:'
      },
      {
        type: 'code',
        language: 'nginx',
        content: `location /vecchia-url {
rewrite ^/vecchia-url$ /nuova-url last;
}`
      },
      {
        type: 'paragraph',
        content: 'In questo esempio, tutte le richieste per /vecchia-url saranno riscritte internamente come /nuova-url.'
      },
      {
        type: 'paragraph',
        content: 'Possiamo fare anche l\'esempio in IIS, quindi con i server del sistema operativo Windows.'
      },
      {
        type: 'paragraph',
        content: 'Se non è stato ancora installato, si deve prima possibile installare il modulo "URL Rewrite" tramite il Pannello di controllo di Windows o tramite il Manager dei ruoli di Windows Server. Dopo l\'installazione del modulo "URL Rewrite", è possibile creare una regola di riscrittura utilizzando l\'interfaccia grafica di gestione del modulo o definendo manualmente una regola nel file di configurazione "web.config" del sito web. Esempio:'
      },
      {
        type: 'code',
        language: 'xml',
        content: `<rule name="Example" stopProcessing="true">

    <match url="^vecchia-url$" />

    <action type="Rewrite" url="nuova-url" />

</rule>`
      },
      {
        type: 'paragraph',
        content: 'Questo codice è un esempio di come utilizzare il modulo URL Rewrite in IIS per riscrivere gli URL senza effettuare un redirect.'
      },
      {
        type: 'paragraph',
        content: '<rule name="Example" stopProcessing="true">: Questa riga definisce una nuova regola di riscrittura chiamata "Example" e imposta l\'attributo stopProcessing su true, il che significa che se questa regola viene soddisfatta, non verranno elaborate ulteriori regole.'
      },
      {
        type: 'paragraph',
        content: '<match url="^vecchia-url$" />: Questa riga definisce il modello di URL da riscrivere. In questo caso, l\'URL deve corrispondere esattamente a vecchia-url.'
      },
      {
        type: 'paragraph',
        content: '<action type="Rewrite" url="nuova-url" />: Questa riga definisce l\'azione da intraprendere quando l\'URL corrisponde al modello definito nella riga precedente. In questo caso, l\'azione è di tipo "Rewrite" e l\'URL viene riscritto come nuova-url.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'URL rewriting e Regex'
      },
      {
        type: 'paragraph',
        content: 'Le espressioni regolari (Regex) sono un potente strumento per trovare e sostituire pattern di testo in modo flessibile, e possono essere utilizzate per riscrivere gli URL in modo da ottenere una struttura più pulita o per migliorare l\'indicizzazione dei motori di ricerca. Quindi, se si ha un grande numero (o tutti) gli url di un sito che contengono query strings e si vogliono eliminare con una sola direttiva di codice, con queste espressioni regolari è possibile farlo senza complicarsi troppo la vita.'
      },
      {
        type: 'paragraph',
        content: 'Ad esempio, se il tuo sito web utilizza un formato di URL del tipo'
      },
      {
        type: 'code',
        language: 'text',
        content: '"https://www.perseo.biz/pagina.php?id=123",'
      },
      {
        type: 'paragraph',
        content: 'e vuoi riscriverlo in un formato più amichevole per gli utenti e per i motori di ricerca come'
      },
      {
        type: 'code',
        language: 'text',
        content: '"https://www.perseo.biz/pagina/123",'
      },
      {
        type: 'paragraph',
        content: 'puoi utilizzare un\'espressione regolare come questa in un file di configurazione di URL rewriting (ad esempio, in un file .htaccess per un server Apache):'
      },
      {
        type: 'code',
        language: 'apache',
        content: `RewriteEngine On
RewriteRule ^pagina/([0-9]+)/?$ pagina.php?id=$1 [NC,L]`
      },
      {
        type: 'paragraph',
        content: 'Dove la parte ^pagina/([0-9]+)/?$ è un\'espressione regolare che corrisponde a un URL che inizia con "pagina/" seguito da uno o più numeri e termina con un "/" opzionale.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sull'URL rewriting"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Che differenza c'è tra URL rewriting e redirect?"
      },
      {
        "type": "paragraph",
        "content": "Con il redirect il server manda l'utente a un altro indirizzo. Con il rewriting il server interpreta internamente un URL leggibile e restituisce la risorsa, senza che l'indirizzo nella barra cambi."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Perché gli URL dinamici possono creare problemi SEO?"
      },
      {
        "type": "paragraph",
        "content": "Perché sono lunghi e poco leggibili, possono generare contenuti duplicati (la stessa pagina con parametri diversi) e fanno sprecare tempo di scansione ai motori di ricerca su risorse poco importanti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come si attiva l'URL rewriting?"
      },
      {
        "type": "paragraph",
        "content": "Dipende dal web server: su Apache con il modulo mod_rewrite e le regole nel file .htaccess, su Nginx con la direttiva rewrite nel file di configurazione, su IIS con il modulo URL Rewrite."
      }
    ]
  },
  {
    slug: 'come-internazionalizzare-in-modo-ottimale-un-sito',
    title: 'Come internazionalizzare in modo ottimale un sito',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2023-03-31',
    excerpt: 'Guida completa all\'internazionalizzazione del tuo sito web per mercati esteri.',
    content: '',
    image: '/images/internazionalizzazione-featured.png',
    sections: [
      {
        type: 'paragraph',
        content: 'Se hai un e-commerce o comunque un servizio che è già attivo in Italia o nel paese natìo e vuoi espanderlo in altri paesi, devi stare molto attento ad una serie di step e configurazioni necessarie.'
      },
      {
        type: 'paragraph',
        content: 'Innanzitutto domandati: a chi mi sto rivolgendo? Alcuni CEO e titolari con cui ho parlato negli anni, alla fine volevano creare un sito multilingua, ma per gli stranieri che vivevano in Italia. Discorso diverso per chi, invece, cerca di espandere il mercato rivolgendosi ai Paesi esteri. Parliamo invece qui di siti multiregionali, cioè quando vuoi rivolgerti agli abitanti di un certo Paese.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Analisi'
      },
      {
        type: 'paragraph',
        content: 'Sicuramente cominciare analizzando il target, la lingua, gli usi, i costumi di una determinata località è uno step necessario per configurare al meglio i processi aziendali lì. Bisogna non perdere la propria brand identity, ma adattandosi e immergendosi in quella specifica cultura. Questo significa che, tecnicamente, anche gli orari possono cambiare. La mia attività avrà sicuramente una chat o un supporto per gli utenti e, qualora si spostasse in America, dovrò avere chi lavora da lì direttamente o assumere persone che vivono in Italia che parlano l\'americano, ma disposte a lavorare di notte.'
      },
      {
        type: 'paragraph',
        content: 'Se ho un e-commerce che voglio aprire anche negli Stati Uniti sarò obbligato a gestire le spedizioni americane, così come dovrò impostare la sales tax (la nostra IVA) dei vari Stati (per esempio: l\'aliquota della sales tax della California è il 7,25%).'
      },
      {
        type: 'paragraph',
        content: 'Altro passaggio è verificare se la mia tipologia di prodotto è opportuna inserirle nel mercato di quel dato Paese. Ad esempio: se vendo carne suina di alta qualità e sto cercando di internazionalizzare il mio e-commerce nei Paesi arabi, ci saranno diversi problemi nel target.'
      },
      {
        type: 'paragraph',
        content: 'Non per ultimo, adattare la strategia di pricing: il prezzo è un fattore importante per i clienti di tutto il mondo. È necessario adattare la strategia di pricing ai diversi mercati, tenendo conto dei costi di produzione, dei dazi doganali e della concorrenza locale.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Contenuti'
      },
      {
        type: 'paragraph',
        content: 'Ora che sono entrati in gioco ChatGPT e Bing AI, non farti tentare di scrivere contenuti per il tuo sito o le loro versioni in altri Paesi usando completamente questi strumenti senza revisioni, né controlli umani. Non sono perfetti al 100% e gli errori che possono generare, sono dietro l\'angolo.'
      },
      {
        type: 'paragraph',
        content: 'Avere un copywriter che generi gli articoli, conoscendo alla perfezione: modi di dire, espressioni locali, termini più appropriati al contesto semantico, è di indubbio vantaggio e potenziali segnali che Google potrebbe apprezzare molto, posizionando il tuo sito più in alto rispetto ai tuoi competitor. I contenuti, inoltre, devono tenere conto, oltre alla cultura, ma anche alle regolamentazioni locali e giurisprudenza nazionale, così come ai controlli legati alla qualità del prodotto che potrebbero eseguire nei tuoi confronti.'
      },
      {
        type: 'paragraph',
        content: 'In America, se vendi prodotti alimentari, potresti ricevere visita dal Food and Drug Administration o dal dipartimento dell\'Agricoltura degli Stati Uniti (USDA)'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Siti Multilingua e multiregionali: le tecniche'
      },
      {
        type: 'paragraph',
        content: 'Ora, dopo una dovuta parentesi introduttiva teorica sull\'internazionalizzazione digitale di un\'azienda, è arrivato il momento di immergerci un po\' nel mondo della tecnica. Partiamo dagli utenti che trovano un sito multilingua: questa situazione è abbastanza semplice. Puoi aggiungere direttamente sul menù una tendina che permette di scegliere all\'utente la lingua che preferisce. Se clicca su "En", vedrà automaticamente tutto il testo del sito in inglese. Così come sarà per le altre lingue. Per gli utenti è facile, basta un click e seleziona la lingua. Per i motori di ricerca, potrebbe essere un po\' fastidioso. Gli algoritmi potrebbero porsi il problema di quale pagine inserire nelle pagine delle ricerche. La versione italiana, quella inglese o qualche altra lingua? Purtroppo, ancora oggi, vanno un po\' in confusione.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'L\'attributo Hreflang'
      },
      {
        type: 'paragraph',
        content: 'È qui che Google viene in aiuto agli sviluppatori con un attributo HTML che si chiama "Hreflang". Inserito nell\'head della pagina, informa i motori di ricerca che una pagina "madre" ha alcune pagine "figlie" in altre lingue. Sempre nell\'intestazione puoi inserire sia i Paesi che vuoi raggiungere, sia gli abitanti che non sono originari di quel Paese. Guarda qui:'
      },
      {
        type: 'code',
        language: 'html',
        content: `<link rel="alternate" href="http://it.miosito.com" hreflang="us-it"/>
<link rel="alternate" href="http://es.miosito.com/paese-bello" hreflang="it-es"/>`
      },
      {
        type: 'paragraph',
        content: 'Nel primo caso abbiamo un sottodominio "it.miosito" che indica che il paese a cui ci rivolgiamo è l\'Italia. Mentre, i valori dell\'hreflang "us-it" alla fine, indicano che i contenuti sono in americano/inglese, però per gli utenti che si trovano in Italia. Queste righe di codice bisognerebbe applicarle per ogni pagina che ha più versioni di lingue, in modo che Google riesca a capire quale versione mostrare a quali utenti di una determinata regione geografica.'
      },
      {
        type: 'paragraph',
        content: 'Così come nel secondo esempio: il sottodominio è spagnolo, ma stiamo dicendo a Google che i contenuti della pagina "paese bello" sono in italiano per gli utenti che si trovano in Spagna. Ricordo sempre di usare il formato ISO 639-1 per le lingue e ISO 3166-1 Alpha 2 per indicare le regioni geografiche, quindi, ad esempio:'
      },
      {
        type: 'paragraph',
        content: 'it per l\'Italia e non ita o altre varianti it-es e non ita-spa per contenuti italiani per utenti spagnoli.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Comunicare l\'hreflang nella sitemap'
      },
      {
        type: 'paragraph',
        content: 'Tra i vari metodi per dire a Google "Ehi, guarda che ho un sito in lingue diverse", c\'è anche l\'invio della sitemap. Per esempio, per questi URL:'
      },
      {
        type: 'paragraph',
        content: 'https://www.miosito.com/en/pagina-specifica https://www.miosito.com/fr/pagina-specifica https://www.miosito.com/de/pagina-specifica'
      },
      {
        type: 'code',
        language: 'xml',
        content: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
                            http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
  <url>
    <loc>https://www.miosito.com/en/pagina-speciica</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://www.miosito.com/en/pagina-speciica" />
    <xhtml:link rel="alternate" hreflang="fr" href="https://www.miosito.com/fr/pagina-speciica" />
    <xhtml:link rel="alternate" hreflang="de" href="https://www.miosito.com/de/pagina-speciica" />
  </url>
  <url>
    <loc>https://www.miosito.com/fr/pagina-speciica</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://www.miosito.com/en/pagina-speciica" />
    <xhtml:link rel="alternate" hreflang="fr" href="https://www.miosito.com/fr/pagina-speciica" />
    <xhtml:link rel="alternate" hreflang="de" href="https://www.miosito.com/de/pagina-speciica" />
  </url>
  <url>
    <loc>https://www.miosito.com/de/pagina-speciica</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://www.miosito.com/en/pagina-speciica" />
    <xhtml:link rel="alternate" hreflang="fr" href="https://www.miosito.com/fr/pagina-speciica" />
    <xhtml:link rel="alternate" hreflang="de" href="https://www.miosito.com/de/pagina-speciica" />
  </url>
</urlset>`
      },
      {
        type: 'paragraph',
        content: 'In questo esempio, ci sono tre voci <url>nella sitemap, una per ciascuna delle tre versioni della pagina. Il <loc> indica l\'URL della pagina stessa e ogni URL contiene anche un tag <xhtml:link> che specifica l\'attributo hreflang per indicare la lingua della pagina.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'E tramite la Search Console?'
      },
      {
        type: 'paragraph',
        content: 'No, questa opzione non è più supportata. Una volta era possibile comunicare le versioni in differenti lingue anche tramite la vecchia Search Console. Ora lo strumento è stato rimosso da tempo perché è diventato obsoleto. Però Google, ovviamente riconosce e supporta sempre il tag hreflang.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'E se non sono pagine in HTML?'
      },
      {
        type: 'paragraph',
        content: 'Puoi utilizzare l\'intestazione HTTP per informare i motori di ricerca di varianti di risorse con altri formati diversi da HTML, come il ".pdf". Esempio:'
      },
      {
        type: 'code',
        language: 'text',
        content: `HTTP/1.1 200 OK
Content-Type: application/pdf
Link:
<https://per-seo.com/en/file.pdf>; rel="alternate"; hreflang="en",
<https://per-seo.com/it/file.pdf>; rel="alternate"; hreflang="it",
<https://per-seo.com/es/file.pdf>; rel="alternate"; hreflang="es"`
      },
      {
        type: 'heading',
        level: 2,
        content: 'Sottocartelle, sottodomini, o TLD nuovi?'
      },
      {
        type: 'paragraph',
        content: 'Nel processo di internazionalizzazione del sito web, non bisogna sottovalutare questi 3 aspetti. Conoscerli, renderà molto più chiaro il quadro e le scelte tecniche che vuoi intraprendere. Partiamo dall\'inizio.'
      },
      {
        type: 'table',
        headers: ['', 'Pro:', 'Contro:'],
        rows: [
          {
            label: 'ccTLD: perseo.biz',
            pro: [
              'Target chiarissimo',
              'Segnale Internazionale forte',
              'Risultati di ricerca più pertinenti',
              'Facile set up di Search Console'
            ],
            contro: [
              'Scelta costosa',
              'Gestione difficoltosa essendo più siti)',
              'Target di un solo paese'
            ]
          },
          {
            label: 'Sottodominio: it.per-seo.com',
            pro: [
              'Semplice Setup',
              'Segnale internazionale buono',
              'Facile implementazione su Search Console'
            ],
            contro: [
              'Segnale internazionale meno forte del TLD',
              'Risultati di ricerca meno pertinenti'
            ]
          },
          {
            label: 'Sottocartelle: per-seo.com/it/',
            pro: [
              'Facile setup',
              'Economico',
              'Unico dominio forte'
            ],
            contro: [
              'Segnale internazionale debole',
              'Risultati di ricerca più confusi'
            ]
          },
          {
            label: 'Parametri URL: per-seo.com?loc=it',
            pro: [
              'Economico'
            ],
            contro: [
              'Difficoltà del motore di ricerca a leggere gli indirizzi URL',
              'Segnale internazionale molto debole',
              'Generalmente non consigliato'
            ]
          }
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Quale la migliore scelta?'
      },
      {
        type: 'paragraph',
        content: 'Naturalmente la risposta è: dipende. Se hai un e-commerce molto grosso e vuoi essere presente in maniera capillare nei vari Paesi, non ti resta che comprare quanti più domini possibili nelle nazioni che vorresti "conquistare" ed essere ben visibile su Google.de, Google.uk, Google.fr ecc…Se hai siti minori, puoi puntare benissimo sulla via di mezzo dei sottodomini. Se gli hreflang sono impostati bene, è comunque un\'ottima soluzione per far capire ai motori di ricerca quali pagine mostrare agli utenti di quella determinata nazione. Vediamo cosa dice proprio Google:'
      },
      {
        type: 'paragraph',
        content: 'La prima cosa che vorrai considerare è se ha senso per te acquistare domini di primo livello (TLD) specifici per paese per tutti i paesi che prevedi di servire… I ccTLD sono utili se desideri scegliere come target i paesi a cui è associato ciascun TLD, un metodo noto come targeting geografico. Supponiamo che i tuoi contenuti in tedesco siano specifici per gli utenti tedeschi e non altrettanto rilevanti per gli utenti di lingua tedesca in Austria o Svizzera. In questo caso, vorresti registrare un dominio sul TLD .de. Gli utenti tedeschi identificheranno il tuo sito come locale di cui è più probabile che si fidino. D\'altra parte, può essere piuttosto costoso acquistare domini sui TLD specifici per paese ed è più complicato aggiornare e mantenere più domini. Quindi, se il tuo tempo e le tue risorse sono limitati, prendi in considerazione l\'acquisto di un dominio non specifico per paese (TLD), che ospita tutte le diverse versioni del tuo sito web. In questo caso, consigliamo una di queste due opzioni:1) Mettere il ​contenuto di ogni lingua in un diverso sottodominio. Per il nostro esempio, avresti en.example.com, de.example.com ed es.example.com.'
      },
      {
        type: 'paragraph',
        content: '2)Mettere il ​​contenuto di ogni lingua in una sottodirectory diversa. Questo è più facile da gestire durante l\'aggiornamento e la manutenzione del tuo sito. Per il nostro esempio, avresti example.com/en/, example.com/de/ e example.com/es/.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'La raccomandazione di John Mueller sull\'uso di x-default'
      },
      {
        type: 'paragraph',
        content: 'John Mueller, Senior Search Analyst / Search Relations di Google, una di quelle personalità che illuminano la comunità SEO da anni, poco tempo fa si è espresso proprio su questi temi di sottocartelle ed hreflang in un thread di Reddit.'
      },
      {
        type: 'paragraph',
        content: 'Ma sottolinea, soprattutto, l\'importanza dell\'attributo x-default. Questo attributo indica ai motori di ricerca di restituire agli utenti la loro lingua specifica quando non viene specificata esplicitamente. Mettiamo che in un sito esistano la versione inglese, francese e italiana, aggiungendo questo attributo, Google mostrerà i risultati agli utenti che parlano quella specifica lingua.'
      },
      {
        type: 'paragraph',
        content: 'Ma, attenzione: Questo non lo si può fare per tutte le pagine.'
      },
      {
        type: 'paragraph',
        content: 'Mueller ha dichiarato che è un attributo molto utile per le homepage, soprattutto quando si eseguono reindirizzamenti geo-IP. L\'attributo potrebbe aiutare quando l\'home reindirizza alla versione appropriata affinché gli utenti inglesi vedano la pagina in inglese, quelli francesi in francese e gli italiani in italiano.'
      },
      {
        type: 'paragraph',
        content: '"Se per gli utenti statunitensi, "/" (solo quella pagina) reindirizza a "/us" e hai hreflang su /us, /fr con x-default assegnato a /us, ciò che può accadere è che Google veda "/" come se fosse una pagina inglese, riconoscendo anche /us, /fr come pagine separate, quindi mostra sia "/" che "/(una delle altre" nei risultati della ricerca.'
      },
      {
        type: 'paragraph',
        content: 'Questo puoi evitarlo impostando "/" come x- predefinito (anche se reindirizza), Google vedrà "/" come "/us" predefinito per gli Stati Uniti, "/fr" per la Francia.'
      },
      {
        type: 'paragraph',
        content: 'Ciò significa anche che non puoi avere "/eu" come x-default (può esserci solo un #highlander #xdefault ), ma puoi comunque usarlo specificandolo come hreflang per un gruppo di paesi comuni (puoi specificare più paesi per URL). Quindi alla fine avresti "/" = x-default, "/us" per gli Stati Uniti, "/fr" per la Francia, "/eu" per un gruppo di paesi e reindirizzare da "/" alla versione migliore .'
      },
      {
        type: 'paragraph',
        content: 'Tutto questo è solo per la home page, non lo farei per nessuna delle altre pagine del sito perché è così complesso e difficile da gestire, e anche perché la home page è probabilmente la pagina che ottiene il maggior numero di impressioni di ricerca."'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sui siti multilingua"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "A cosa serve l'attributo hreflang?"
      },
      {
        "type": "paragraph",
        "content": "Indica ai motori di ricerca le versioni di una pagina in altre lingue o per altri paesi, così Google può mostrare a ogni utente quella giusta. Si può inserire nell'head della pagina, nella sitemap o, per i file non HTML come i PDF, nell'intestazione HTTP."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Meglio sottocartelle, sottodomini o domini nazionali?"
      },
      {
        "type": "paragraph",
        "content": "Dipende da risorse e obiettivi. I domini nazionali (.de, .fr) danno il segnale geografico più forte ma costano di più e sono più complessi da gestire. Sottocartelle e sottodomini su un unico dominio sono più semplici, e le sottocartelle sono le più facili da mantenere."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Si può tradurre il sito solo con l'intelligenza artificiale?"
      },
      {
        "type": "paragraph",
        "content": "Meglio di no, almeno non senza revisione. Un copywriter che conosce lingua, modi di dire e regole locali evita errori e produce contenuti più adatti al mercato."
      }
    ]
  },
  {
    slug: 'come-capire-quali-pagine-del-sito-hanno-perso-traffico',
    title: 'Come capire quali pagine del sito hanno perso traffico',
    category: 'seo',
    subcategory: 'copywriting',
    image: '/images/pagine-perso-traffico-featured.png',
    date: '2023-03-24',
    excerpt: 'Usa Google Analytics e Search Console per identificare le pagine che hanno perso visibilità.',
    content: '',
    sections: [
      {
        type: 'paragraph',
        content: 'Abbiamo già parlato di cali di traffico e da quali fattori possono dipendere. Sì, ma un conto è:'
      },
      {
        type: 'list',
        items: [
          'prendersi una bella penalizzazione che vale per tutto il sito',
          'Scoprire che solo alcune pagine hanno perso traffico.'
        ]
      },
      {
        type: 'paragraph',
        content: 'Se ti rendi conto di non avere penalizzazioni grosse (accertandoti che il tuo sviluppatore non abbia commesso violazioni alle linee guida dei motori di ricerca), ma vedi che comunque il sito è sceso di visite, potresti essere autorizzato a pensare che solo alcune pagine sono scese di posizione. Soprattutto, se sono pagine importanti che hanno un ottimo volume (cioè che vengono ricercate da molti utenti al mese) e che portano tanto traffico sul tuo sito. Quindi puoi tirare un mezzo respiro di sollievo e rimboccarti le maniche.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Quali strumenti devo utilizzare per sapere le pagine del mio sito che hanno perso traffico?'
      },
      {
        type: 'paragraph',
        content: 'Come sempre consiglio di utilizzare gli strumenti fondamentali per la SEO: Analytics e Search Console.'
      },
      {
        type: 'paragraph',
        content: 'Su GA4 basta selezionare la proprietà del sito web di cui vuoi analizzare il traffico e selezionare:'
      },
      {
        type: 'paragraph',
        content: 'Report → Coinvolgimento → Pagine e schermate e il grafico ti mostrerà l\'andamento delle pagine nel tempo (puoi selezionare le date in alto a destra).'
      },
      {
        type: 'paragraph',
        content: 'In Search Console, andiamo un po\' più verso l\'esterno del sito, incontrando le parole chiavi per cui gli utenti ti trovano. Una volta selezionata la proprietà che vuoi controllare, basta andare su:'
      },
      {
        type: 'paragraph',
        content: 'Rendimento e nella tabella sotto il grafico, selezionare "Pagine". Puoi cliccare su ogni pagina della lista vedendo l\'andamento del proprio traffico, selezionando in alto l\'intervallo di date. L\'impostazione di Search Console di default è di 3 mesi, ma tu puoi ampliarla fino a 16 mesi, così vedrai il rendimento di traffico della tua pagina.'
      },
      {
        type: 'paragraph',
        content: 'Così come, al contempo, potrai renderti conto del rendimento delle query cercate (ovvero le parole chiavi) associate alla tua pagina. Nel grafico, dove vedi le tab di "Clic totali", "Impressioni totali" e "CTR media", a fianco trovi anche "Posizione media". Selezionando questa spunta, nel grafico vedrai una linea arancione che indicherà se la tua pagina, associata a quella specifica parola chiave, sta salendo di posizione nei risultati di ricerca.'
      },
      {
        type: 'paragraph',
        content: 'È una metrica molto importante che molti sottovalutano. Perché è qui che vedi se, effettivamente, la tua pagina scala le posizioni o Google la sta scaraventando nelle ultime pagine di ricerca. Ricordati che questa è la posizione media, perciò non quella assoluta. Se Search Console ti indica, ad esempio, che quella pagina è alla posizione 45, potresti trovarla nella quarta pagina di Google, come in quinta o addirittura in terza (molte volte non è puntualmente aggiornata la Console, quindi non prendere per verità assoluta i dati che restituisce).'
      },
      {
        type: 'paragraph',
        content: 'Seozoom, invece, ti dà sia l\'esatta posizione, all\'interno della SERP (le pagine dei risultati di ricerca), della pagina associata a quella parola chiave e sia quanti utenti ha perso. Ricorda che sono solo stime. Puoi anche vedere se ci sia stato qualche aggiornamento dell\'algoritmo di Google che può aver inficiato la perdita di posizioni delle pagine in questione. In più, questo meraviglioso strumento, indica se, nonostante la perdita di posizioni, sia, comunque in leggera risalita, rispetto all\'ultima scansione Seozoom, o meno. Partendo da questi dati, puoi valutare di lasciar stare un po\' quella pagina, assistendo in modo passivo alla sua risalita oppure rimettere mano al contenuto, ai link, alla velocità ecc…'
      },
      {
        type: 'paragraph',
        content: 'Utilizzando Excel ed esportando i dati di questi tre potentissimi strumenti, puoi avere un pieno controllo di cosa fare e su quali pagine esatte agire. Se vuoi vedere dove può portare questa analisi, leggi i miei [casi studio SEO](/casi-studio-seo/): in uno, è stata proprio Search Console a farci scoprire che gli articoli di un cliente erano spariti.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Nightwatch'
      },
      {
        type: 'paragraph',
        content: 'Un altro piccolo strumento, che in realtà è un\'estensione di Chrome, si chiama Nightwatch. Una volta installato, nella barra "search query" puoi inserire la parola chiave che ti interessa e nella barra "find url" l\'url del sito. In un secondo ti restituirà la posizione esatta della pagina all\'interno dei risultati di ricerca. In questo capirai di quanto sei andato sotto per quella pagina, inserendo solo il nome dominio e non l\'url completo della pagina del tuo sito. È un piccolo strumento. La stessa operazione la puoi fare da Seozoom, ma se sei in quel momento su Chrome e vuoi fare una ricerca al volo, è molto utile.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sul calo di traffico delle pagine"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come vedo quali pagine hanno perso traffico in GA4?"
      },
      {
        "type": "paragraph",
        "content": "Vai su Report → Coinvolgimento → Pagine e schermate e confronta l'andamento delle pagine nel periodo che ti interessa."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "E in Search Console?"
      },
      {
        "type": "paragraph",
        "content": "Nel report \"Rendimento\", scheda \"Pagine\": clicchi su una pagina e vedi clic, impressioni e posizione media nel tempo, fino a 16 mesi indietro, insieme alle query per cui si posiziona."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "La posizione media di Search Console è la posizione reale?"
      },
      {
        "type": "paragraph",
        "content": "No, è una media sul periodo selezionato. Una pagina in posizione media 45 può trovarsi in terza, quarta o quinta pagina a seconda del giorno e della ricerca."
      }
    ]
  },
  {
    slug: 'anteprima-prodotti-in-pagine-google',
    title: 'Come posso far apparire i miei prodotti nelle pagine Google',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2023-03-14',
    excerpt: 'Implementa i dati strutturati per far apparire i tuoi prodotti nei rich snippets di Google.',
    content: '',
    image: '/images/errori-404-featured.png',
    sections: [
      {
        type: 'paragraph',
        content: 'Iniziamo con un po\' di glossario di Web Marketing, così abbiamo meno problemi di termini in futuro. Non spaventarti, ho bisogno che tu conosca solo 2 termini in "web marketese", così riuscirai a seguirmi meglio in questo ed in altri articoli:'
      },
      {
        type: 'paragraph',
        content: 'SERP = sta per Search engine results page. Cioè le classiche pagine di ricerca. Quando cerchi qualcosa su Google e vedi i siti in ordine, quella è la prima pagina della SERP. Se prosegui verso la seconda e le altre pagine, sei sempre nelle SERP, ma stai vedendo i risultati/siti che, a quanto pare, piacciono di meno a Google. Altrimenti li avresti trovati in prima pagina, subito dopo che effettui una qualsiasi ricerca.'
      },
      {
        type: 'paragraph',
        content: 'SNIPPET = gli snippet non sono altro che i siti all\'interno della SERP. Vedi il titolo della pagina, sotto l\'indirizzo URL e poi una descrizione di quel sito specifico? Bene le 3 cose insieme, creano un unico Snippet. Quindi, ogni risultato/sito ha un suo snippet: con un proprio titolo, un indirizzo e una descrizione.'
      },
      {
        type: 'paragraph',
        content: 'Bene, fatta questa brevissima premessa, possiamo già addentrarci nel cuore dell\'argomento di questo articolo. Ti blocco subito. Forse starai già pensando "Ma io vedo non solo questi snippet come li chiami tu, ma alcune volte vedo delle stellette, delle immagini a fianco il sito, oppure, ricordo che quando ho cercato su Google "ricetta carbonara", a metà della prima pagina, ho visto dei riquadri con 3 foto e 3 ricette della carbonara di 3 siti diversi".'
      },
      {
        type: 'paragraph',
        content: 'Non è raro infatti imbattersi in questi snippet ricchi. Difatti si chiamano proprio "Rich Snippet" e fanno apparire il proprio sito diversamente rispetto agli altri. Così un utente quando scorre i risultati di ricerca, viene più colpito dalle stellette o dai riquadri ed è più portato a cliccare ed entrare in quelle pagine.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come si fa ad ottenere questi risultati?'
      },
      {
        type: 'paragraph',
        content: 'Non c\'è nessun trucco, nessuna magia e non è vero, come alcuni truffatori dicono, che decide Google se vuole far apparire nei suoi risultati stelle, recensioni, immagini ecc… In parte è vero. Nel senso che il giudice finale è sempre il motore di ricerca, questo è indubbio. Ma noi possiamo fare qualcosa? Certamente. Dobbiamo comunicare a Google che vogliamo quelle "aggiunte" nel nostro snippet.'
      },
      {
        type: 'paragraph',
        content: 'Sì, ma come? No, non dobbiamo chiamare nessuna assistenza e chiedere se possono farci il piacere di mettere foto, stelline o altro. Bisogna comunicare, ovviamente, tramite codice. Qui scenderò un po\' più nel tecnico.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Aggiungere i dati strutturati nel tuo sito web'
      },
      {
        type: 'paragraph',
        content: 'I dati strutturati comunicano a Google le informazioni aggiuntive sulle tue pagine e i tuoi prodotti, così, comprendendo meglio ciò che tratta il sito, può decidere, eventualmente, di applicare i risultati avanzati che accennavamo prima.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come inserire i dati strutturati?'
      },
      {
        type: 'paragraph',
        content: 'Se utilizzi un CMS come WordPress, esistono vari plug-in che consentono di inserire i dati strutturati sul tuo sito senza che tu debba conoscere codici e avere requisiti tecnici. Il formato che Google preferisce, si chiama "Json-ld" e questo è un esempio:'
      },
      {
        type: 'code',
        language: 'html',
        content: `<html>
  <head>
    <title>'Nduja di Spilinga</title>
    <script type="application/ld+json">
    {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": "'Nduja di Spilinga",
      "description": "Prodotto artigianale e tipico della Calabria, la 'nduja viene preparata con rifili di pancetta e guanciale del suino.",
      "review": {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "4",
          "bestRating": "5"
        },
        "author": {
          "@type": "Person",
          "name": "Perseo"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.4",
        "reviewCount": "89"
      }
    }
    </script>
  </head>
  <body>
  </body>
</html>`
      },
      {
        type: 'paragraph',
        content: 'Scusami, ma ho fatto un esempio con la \'Nduja di Spilinga che amo da morire. Dunque, ho comunicato a Google che nel mio sito esiste un prodotto che si chiama "\'Nduja di Spilinga", con una certa descrizione e con un\'ottima valutazione "4" su "5" che è il best rating. Sostituendo questi valori (nome, descrizione ecc..) avrai anche tu comunicato a Google quel prodotto e, se deciderà un giorno, potrai vedere le stra-citate stelle nei risultati di ricerca in corrispondenza del tuo snippet.'
      },
      {
        type: 'paragraph',
        content: 'Visita il sito di schema e guarda quali informazioni in più vorresti aggiungere per il tuo sito. Una volta letti i vari schemi che ti servono, non resta che copiare e incollare il codice json-ld sulle tue pagine specifiche, ricordandoti di sostituire le tue informazioni da quelle di default che hai selezionato dal sito schema.org.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come far apparire i prodotti nei riquadri in alto della pagina di ricerca Google?'
      },
      {
        type: 'paragraph',
        content: 'Se intendi questi risultati:'
      },
      {
        type: 'image',
        src: '/images/google-shopping-prodotti.webp',
        alt: 'Prodotti nelle pagine Google: annunci Google Shopping per la ricerca nduja di Spilinga, con foto, prezzo e negozio'
      },
      {
        type: 'paragraph',
        content: 'Dovrai aggiungere delle stringhe di codice all\'interno del json-ld, come ad esempio:'
      },
      {
        type: 'code',
        language: 'html',
        content: `<html>
  <head>
    <title>'Nduja di Spilinga </title>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": "'Nduja di Spilinga ",
        "image": [
          "https://perseo.biz/wp-content/uploads/2023/03/1x1.png",
          "https://perseo.biz/wp-content/uploads/2023/03/4x3.png",
          "https://perseo.biz/wp-content/uploads/2023/03/16x9.png"
         ],
        "description": " Prodotto artigianale e tipico della Calabria, la 'nduja viene preparata con rifili di pancetta e guanciale del suino.",
        "sku": "0446310786",
        "mpn": "925872",
        "brand": {
          "@type": "Brand",
          "name": "Spilinga SRL"
        },
        "review": {
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": "4",
            "bestRating": "5"
          },
          "author": {
            "@type": "Person",
            "name": "Perseo"
          }
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.4",
          "reviewCount": "89"
        },
        "offers": {
          "@type": "AggregateOffer",
          "offerCount": "5",
          "lowPrice": "4,80",
          "highPrice": "9,99",
          "priceCurrency": "EUR"
        }
      }
    </script>
  </head>
  <body>
  </body>
</html>`
      },
      {
        type: 'paragraph',
        content: 'Come vedi ho aggiunto alcune foto, il brand, lo sku, il prezzo principale e il prezzo scontato. Ma potrebbe non bastare, perché può essere necessario caricare i tuoi prodotti in Google Merchant Center. Questi valori e, qualcuno in più, dovrai reinserirli quando, una volta registrato sulla piattaforma, sarai all\'interno della sua dashboard. Stavolta non ci sarà nessun codice strano, ti troverai di fronte un\'interfaccia molto intuitiva e, di conseguenza, sarà molto facile inserire i valori nei campi.'
      },
      {
        type: 'paragraph',
        content: 'Anzi, settando alcune opzioni, avrai la possibilità di caricare il tuo feed di prodotti o addirittura lasciar scansionare il tuo sito da Google stesso, non esaurendoti più di tanto. Su come inserire i prodotti e farli apparire in Google Shopping, mi incaricherò di scrivere un articolo o fare un video tutorial a parte.'
      },
      {
        type: 'paragraph',
        content: 'Ma già adesso, su youtube e altri siti, troverai ottime guide che ti seguiranno step by step nel processo di aggiunta di prodotti. Ti basti sapere che i dati strutturati, più l\'utilizzo di Merchant Center, sono la migliore operazione per far capire e migliorare l\'esperienza dell\'algoritmo Google nella comprensione del feed dei prodotti del tuo e-commerce.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sui prodotti nei risultati di Google"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa sono i rich snippet?"
      },
      {
        "type": "paragraph",
        "content": "Sono risultati di ricerca arricchiti con informazioni in più rispetto a titolo, URL e descrizione: per esempio stelle delle recensioni, prezzo, disponibilità o immagini."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come si ottengono stelle e prezzo nei risultati di Google?"
      },
      {
        "type": "paragraph",
        "content": "Aggiungendo alla pagina i dati strutturati Product in formato JSON-LD, con nome, prezzo e valutazioni. Google però decide in autonomia se mostrarli."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Basta il markup per comparire tra i prodotti di Google?"
      },
      {
        "type": "paragraph",
        "content": "Non sempre. Per comparire nelle sezioni dedicate ai prodotti spesso serve anche caricare il catalogo su Google Merchant Center. Dati strutturati e Merchant Center insieme sono la combinazione più solida."
      }
    ]
  },
  {
    slug: 'perche-un-sito-perde-visite',
    title: 'Perché un sito perde visite',
    category: 'seo',
    subcategory: 'technical-seo',
    image: '/images/sito-perde-visite-featured.png',
    date: '2023-03-14',
    excerpt: 'Analisi delle cause principali della perdita di traffico organico e come risolverle.',
    content: '',
    sections: [
      {
        type: 'paragraph',
        content: 'Ci sono varie spiegazioni tecniche e meno tecniche sulle ragioni per cui un sito perda un consistente numero di visite. Alcune di natura interna al sito e altre dovute a fattori esterni. Ma prima di farsi prendere dal panico e assumere tranquillanti, esaminiamo con calma i principali fattori. Innanzitutto da dove stai vedendo la perdita di traffico? Da Analytics, Search Console, Semrush, Seozoom o tool come Similarweb?'
      },
      {
        type: 'paragraph',
        content: 'È importante conoscere la diversità di questi strumenti perché riportano dati e numeri diversi l\'uno dall\'altro, proprio perché alcuni di loro raccolgono dati di stima e altri dati molto più certi.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Stai guardando le visite da Google Analytics/GA4?'
      },
      {
        type: 'paragraph',
        content: 'Ok. Un errore che ho fatto anni fa, è stato quello di vedere un calo di visite incredibile da Analytics ma, allo stesso tempo, vedere le parole chiavi, che portavano più traffico sul sito, immobili in prima pagina. Non avevano neanche cambiato posizione all\'interno della prima pagina. E allora cos\'era successo? Il fatto di essere giovane e non avere tanta esperienza. Scherzo (o meglio: non tanto). In buona sostanza avevo inserito il codice di Google Analytics all\'interno del sito in WordPress dentro il file "header.php" precisamente tra l\'apertura del tag'
      },
      {
        type: 'code',
        language: 'html',
        content: '<head> e la sua chiusura</head>.'
      },
      {
        type: 'paragraph',
        content: 'Fin qui tutto ok. Vedevo le visite, le conversioni che crescevano, le pagine più visitate, quali dispositivi utilizzavano gli utenti che atterravano sul sito ecc…Insomma nessun tipo di problema. Ma un giorno, dopo aver fatto una sana e ricca colazione ed essermi seduto di fronte la mia scrivania, accendo il PC, vado sul pannello di gestione Analytics e vedo una calata di visite, stile montagna russa dei Luna Park, verso il basso. Non ho assunto psicofarmaci, ma sono andato nel pallone più totale, anche perché, come dicevo prima, vedevo tutto regolarmente nei risultati di ricerca. Dopo aver fatto qualche domanda a qualche amico e aver scritto su alcuni gruppi Facebook e forum di WordPress, finalmente ne sono venuto a capo. Il problema era che non stessi usando un tema child.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Cos\'è un tema child di WordPress?'
      },
      {
        type: 'paragraph',
        content: 'Un tema child è, appunto, un tema figlio che è l\'esatta copia del tema padre.'
      },
      {
        type: 'paragraph',
        content: 'Sì, ma perché dovrei utilizzarlo in WordPress?'
      },
      {
        type: 'paragraph',
        content: 'Perché si possono fare modifiche senza modificare i codici del tema padre. È come se avesse una barriera protettiva. E questa barriera serve soprattutto a non far sovrascrivere il codice quando il tema principale viene aggiornato. Ed è quello che è successo a me: gli sviluppatori del tema che stavo utilizzando, lo hanno aggiornato e automaticamente, così come chiunque lo stava utilizzando in quel momento nel suo WordPress, si è trovato con tutti i file aggiornati. Questo vuol dire che se qualcuno aveva messo mano nel function.php, header.php o in qualsiasi altro file, le modifiche non le ha viste più perché gli sono state cancellate. Quindi, il codice di tracciamento di Analytics che avevo aggiunto prima, non esisteva più dopo l\'aggiornamento del template e Analytics mi restituiva 3 utenti nell\'ultima giornata, quando, in genere, me ne segnava, in media, 700. Consiglio spassionato:'
      },
      {
        type: 'paragraph',
        content: 'UTILIZZATE SEMPRE TEMI CHILD!'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Stai controllando le visite da Google Search Console?'
      },
      {
        type: 'paragraph',
        content: 'Ok. Se sai leggere ed usare Search Console, potrai renderti conto se hai problemi di indicizzazione di pagine. Indaga se alcune pagine presentano problemi relativi ai video, se sono in 404 o se il tuo sviluppatore ha modificato il file robots.txt rendendole non scansionabili. Controlla la sitemap se ha problemi di invio e se le risorse in essa hanno lo status code 200 e sono raggiungibili. Potresti anche avere problemi di usabilità mobile perché il testo è troppo piccolo o gli elementi del layout sono troppo vicini tra loro, causando problemi a Googlebot per smartphone. Potresti anche avere problemi di velocità di caricamento dovuta ad un appesantimento del sito per colpa di plugin che confliggono tra loro o di immagini troppo grandi. Tieni d\'occhio anche il tuo hosting: se non è perfettamente performante, potresti avere degli errori 5xx dovuti a problemi del server. In questo caso, contatta il tuo provider e una volta risolti i problemi, se hai budget, acquista una CDN, ossia una rete di server dove vengono salvati i contenuti statici del tuo sito e restituiti agli utenti molto, ma molto più velocemente.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Stai controllando le visite da Seozoom?'
      },
      {
        type: 'paragraph',
        content: 'Qui siamo in un territorio un po\' diverso. Possiamo dire che cominciamo ad uscire un po\' dal sito per vedere che situazione si sta venendo a creare fuori. Vediamo un attimo le parole chiavi associate alle pagine che stanno avendo un calo di posizioni e proviamo a ragionare seguendo un po\' di step:'
      },
      {
        type: 'list',
        items: [
          'Le parole chiavi sono stagionali? Nel senso: se hai un hotel in montagna a Roccaraso ed è marzo/aprile, stai tranquillo. Soprattutto se rimani posizionato per keywords transazionali come: "prenotare albergo Roccaraso" o "migliore hotel a Roccaraso", forse è normale che i volumi di ricerca di queste parole, scendano nei mesi primaverili ed estivi e salgano durante l\'autunno/inverno.',
          'Stai notando un calo di sabato e domenica? Se sei un\'attività che fa B2B, probabilmente le aziende chiudono nel weekend causando la perdita di traffico sul sito.',
          'Stai attento al mercato e ai competitors? Tornando all\'esempio dell\'Hotel di Roccaraso, non è che per caso c\'è qualcun altro che abbia aperto un\'attività simile alla tua e, contemporaneamente, ha sviluppato un sito migliore (per contenuti, qualità, facilità di navigazione, sicurezza, video, servizi) del tuo?',
          'Stai controllando di non essere il bersaglio di un attacco spam da qualche dominio malevolo per parole che non c\'entrano niente con i tuoi servizi/prodotti?',
          'Stai controllando che tu non abbia contenuti obsoleti, non al passo con i tempi sul sito?',
          'Stai controllando che tu non abbia contenuti duplicati (cioè pagine identiche) all\'interno del sito?',
          'Stai controllando che chi scriva i contenuti non stia copiando da altri siti?',
          'Stai controllando che, all\'interno del sito, non ci siano pagine simili che concorrono alla prima pagina di Google per le stesse parole chiavi? In questo caso è come se ti facessi concorrenza da solo e Google può ritenere gli argomenti ridondanti.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Ma allora, se non ci sono errori tecnici, perché ho una perdita di traffico?'
      },
      {
        type: 'paragraph',
        content: 'Ci possono essere cause che non dipendono direttamente da ciò che si compie nel sito e fuori. Ad esempio, le fluttuazioni delle SERP (le pagine delle ricerche Google) sono in continua evoluzione e Google non mantiene delle posizioni fisse per i siti vita natural durante. Ci sarà sempre un competitor che spierà i tuoi punti di debolezza che renderanno più forte il suo sito. E una volta che Google se ne accorgerà, saranno "volatili per diabetici" citando Lino Banfi. Perché Google riterrà quest\'ultimo degno di rappresentare gli intenti di ricerca del tuo target, premiandolo con la prima pagina o la prima posizione, una volta era regnata da te.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Le penalizzazioni'
      },
      {
        type: 'paragraph',
        content: 'Stai sempre molto attento allo sviluppatore che scegli perché potrebbe, consapevolmente o inconsapevolmente, far infuriare i motori di ricerca. Ci sono varie tecniche per cercare di "fregare" gli algoritmi, ma quando questi se ne accorgono, vale sempre la citazione di Lino Banfi di cui sopra. Si chiamano tecniche Black Hat e violano le linee guida di Google, Bing, Yandex e compagnia bella. Ad esempio una tecnica Black Hat è quella del cloaking, ovvero quel trucco di riuscire a far apparire il sito in un modo e ai motori di ricerca un altro. Come se esistessero due siti: "uno davanti per gli utenti" e "uno dietro le quinte per i motori di ricerca". Questo per mostrare ai visitatori dei contenuti che potrebbero non essere perfettamente legali o per mostrare link e pulsanti che portino a siti illegali. Infatti un\'altra tecnica Black Hat è quella di creare siti con sneaky redirect.'
      },
      {
        type: 'paragraph',
        content: 'Quali sono?'
      },
      {
        type: 'paragraph',
        content: 'Sono sicuro che li conosci benissimo: mai visto un film in streaming, ad esempio su piattaforme come altadefinizione o filmsenzalimiti? Bene, ti sarai accorto sicuramente che quando premi play, vieni reindirizzato verso altri siti creandoti un fastidio così grande che vorresti distruggere il PC. Ecco, quelli sono gli sneaky redirect e i motori di ricerca, tendono a penalizzarli seriamente. Infatti, se ci fai caso, Google, chiudendogli i domini continuamente, altadefinizione lo dribbla, cambiando sempre il TLD, cioè la parte finale dell\'URL, come:'
      },
      {
        type: 'paragraph',
        content: 'altadefinizione.org, altadefinizione.navy, altadefinizione.guest, altadefinizione.fantasy ecc…'
      },
      {
        type: 'paragraph',
        content: 'Naturalmente esistono varie altre tecniche ma non ci addentriamo troppo nel tecnico. Basta solo che teniate d\'occhio chi sta sviluppando il sito per voi. A meno che non è vostro "cuggino" che vi vuole sicuramente bene e non farebbe mai una cosa del genere (a meno che non ci siano dispute familiari).'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Penalizzazioni manuali e penalizzazioni algoritmiche'
      },
      {
        type: 'paragraph',
        content: 'Se hai le penalizzazioni manuali, puoi stare un po\' più sereno, anche perché vuol dire che non sono gravissime (un po\' come i peccati veniali) e, in molti casi, il tuo sito viene visto come una vittima. Certo, poi è necessario contattare uno sviluppatore per risolvere gli errori, però poi, una volta risolti, dovrebbe riprendere molto presto le posizioni di prima. Vengono segnalate nella Search Console all\'interno della sezione "Sicurezza e azioni manuali". Alcuni di questi problemi li abbiamo già citati:'
      },
      {
        type: 'list',
        items: [
          'link da siti malevoli,',
          'attacco hacker che buca il sito.'
        ]
      },
      {
        type: 'paragraph',
        content: 'A questi possiamo aggiungere ad esempio:'
      },
      {
        type: 'list',
        items: [
          'contenuti scarni che non aggiungono valore',
          'testo nascosto e parole chiave in eccesso (ripetute troppe volte)',
          'problemi relativi ai dati strutturati',
          'e alcune altre.'
        ]
      },
      {
        type: 'paragraph',
        content: 'Le penalizzazioni algoritmiche sono più insidiose perché non vengono affatto segnalate né dalla Search Console, né da altri tool. Quindi, per riuscire a risalire ai problema, è molto più difficoltoso. I principali responsabili di questo tipo di penalizzazione sono le tecniche che abbiamo già citato all\'inizio di questo paragrafo.'
      },
      {
        type: 'paragraph',
        content: 'Una volta risolti i problemi, è inutile guardare le visite o le parole chiavi ogni due minuti. Bisognerà avere molta pazienza, perché se c\'è stato davvero un "pentimento", il bot di Google ci metterà diversi giorni o settimane per riportare il sito verso posizioni accettabili. Portate pazienza!'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Occhio agli update di Google'
      },
      {
        type: 'paragraph',
        content: 'Nell\'agosto 2018 ci fu un terremoto che segnò la storia degli algoritmi di Google: moltissimi siti che vertevano sulla salute e benessere e contenuti medici, videro il proprio sito sbattuto in fondo alle pagine di ricerca Google. Il perché? Fonti ufficiali dissero che Google voleva spazzare via molti di questi perché mostravano contenuti fuorvianti nei confronti di chi ricercava parole o informazioni mediche. In realtà, molte di queste risorse online che avevano ottime recensioni, contenuti freschi e aggiornati, articoli scritti da illustri medici italiani, purtroppo persero talmente tanto traffico che, alcune di loro, chiusero definitivamente la società. Sì, per chi basa tutta la propria attività sull\'online, una come questa, può rappresentare una mazzata che non ti fa rialzare più. Anche una società per cui lavorai, rischiò di chiudere definitivamente dopo il famoso "Agosto nero del 2018". E anche se trattava materie legali, Google lo giudicò negativamente e gli utenti sul sito passarono da 5000 a poche centinaia al giorno.'
      },
      {
        type: 'paragraph',
        content: 'In effetti ho preso un esempio tragico. Ovviamente non è sempre così. Gli aggiornamenti algoritmici ci sono, ma non di questa violenza. Il medic update è stato un caso raro, puoi stare tranquillo. Soprattutto se hai un sito aggiornato, con contenuti veritieri, controllati, aggiornati e scritti da personalità autorevoli nel campo specifico. Però è una buona regola, se noti dei cali nel traffico del sito costanti, informarti se ci sia stato un update da parte di Google e, se sì, quale tipo di intervento è stato apportato. Una volta acquisite le informazioni sui nuovi cambiamenti, puoi muoverti facendo le opportune modifiche che serviranno a farti ricrescere nelle pagine di ricerca.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Interventi sul sito'
      },
      {
        type: 'paragraph',
        content: 'Anche modifiche importanti al sito possono confondere l\'algoritmo e causare penalizzazioni. Mentre aggiungere contenuto coerente generalmente è positivo, cambiamenti strutturali significativi possono creare problemi:'
      },
      {
        type: 'list',
        items: [
          'Cambiare l\'architettura del sito',
          'Sostituire il menù in alto',
          'Modificare o eliminare sezioni con link importanti dalla homepage'
        ]
      },
      {
        type: 'paragraph',
        content: 'Se l\'algoritmo si aspetta di trovare una certa struttura con link in posizioni specifiche e improvvisamente non li trova più, il sito può essere penalizzato.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Migrazioni'
      },
      {
        type: 'paragraph',
        content: 'Le migrazioni sono tra gli argomenti più complessi a livello SEO e di sviluppo. Tipi di migrazione includono:'
      },
      {
        type: 'list',
        items: [
          'Da dominio vecchio a quello nuovo',
          'Da CMS ad altro CMS',
          'Da CMS a framework/linguaggio di programmazione',
          'Da www a non www (o viceversa)',
          'Da http ad https',
          'Da hosting ad altro hosting',
          'Da template ad altro template'
        ]
      },
      {
        type: 'paragraph',
        content: 'Il consiglio dato è provocatorio: NON MIGRATE! Sebbene sia legale e possibile, è un\'operazione complessa specialmente per siti con migliaia di pagine. Anche se il nuovo sito è più user-friendly, veloce e attraente, subisce solitamente un calo drammatico di visite. E se pensi che esageri, nei miei [casi studio SEO](/casi-studio-seo/) trovi un\'azienda di infissi che, con il rifacimento del sito, ha perso l\'intero blog.'
      },
      {
        type: 'paragraph',
        content: 'Immagina un negozio di abbigliamento di fiducia. Se improvvisamente non lo trovi al solito indirizzo, rimani male. Ma se vedi un cartello "Ci siamo trasferiti in Corso Garibaldi – 18", puoi scegliere di seguire o cercare altrove. Sei stato informato.'
      },
      {
        type: 'paragraph',
        content: 'Con i motori di ricerca è uguale: devi comunicare a Google, Bing e altri che il sito si trasferisce. Come?'
      },
      {
        type: 'list',
        items: [
          'Modificando il file .htaccess con direttive di reindirizzamento',
          'Usando plugin WordPress o del tuo CMS',
          'Creando reindirizzamenti pagina per pagina (non basta un\'unica direttiva come con http→https o www→non-www)'
        ]
      },
      {
        type: 'paragraph',
        content: 'Dopo la reindirizzazione, è necessario:'
      },
      {
        type: 'list',
        items: [
          'Risolvere i problemi delle pagine 404',
          'Controllare i meta tag',
          'Inviare la nuova sitemap'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Conclusione'
      },
      {
        type: 'paragraph',
        content: 'Come visto, ci sono molteplici opzioni per dedurre le cause di perdita di traffico. Ogni sito ha una storia diversa, quindi indagare a fondo è essenziale se le operazioni standard non risolvono il problema.'
      },
      {
        type: 'paragraph',
        content: 'Per siti creati con framework piuttosto che CMS, potrebbero esserci problemi più insidiosi. A volte, piccoli errori nel codice PHP (come una variabile inserita erroneamente) possono mettere il sito in noindex, causando crolli drastici di visite.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sul calo di visite di un sito"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Il calo di visite in Analytics significa sempre un calo su Google?"
      },
      {
        "type": "paragraph",
        "content": "No. Prima controlla che il tracciamento funzioni: se il codice di Analytics è stato inserito nel tema principale di WordPress, un aggiornamento del tema può cancellarlo e far crollare le visite solo nei report."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come capisco se il calo è stagionale?"
      },
      {
        "type": "paragraph",
        "content": "Guarda le keyword delle pagine che perdono traffico: se sono legate a un periodo (un hotel in montagna in primavera, un'azienda B2B nel weekend), il calo può essere del tutto normale."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Una migrazione del sito può far perdere traffico?"
      },
      {
        "type": "paragraph",
        "content": "Sì, è una delle cause più frequenti. Per limitare i danni servono redirect pagina per pagina dai vecchi URL ai nuovi, la correzione delle pagine 404, il controllo dei meta tag e l'invio della nuova sitemap."
      }
    ]
  },
  {
    slug: 'errori-404-sul-tuo-sito',
    title: 'Errori 404 sul tuo sito?',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2023-03-10',
    excerpt: 'Come gestire correttamente gli errori 404 e migliorare l\'esperienza utente.',
    content: '',
    image: '/images/errori-404-featured.png',
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Ma cos\'è questo celebre errore 404?'
      },
      {
        type: 'paragraph',
        content: 'È un codice di stato HTTP, così come lo sono tanti altri: 403, 429, 500, 508 ecc… Questi rappresentano tutti errori, diversi, ma sempre errori. Diciamo che il numero giusto che non deve preoccuparci è il 200. Questo vuol dire che il browser (Chrome, Mozilla, Firefox, Safari ecc…) quando chiede "caro server, per caso hai questo indirizzo?" e il server risponde "certo caro Chrome, te lo do immediatamente", siamo di fronte ad un codice di stato 200. Possiamo stare tranquilli? Sì, eccetto se vuoi che non sia più raggiungibile o non voglia farla apparire nei risultati di ricerca o non voglia farla scansionare dai motori di ricerca. Ma questo discorso lo affronteremo in articoli opportuni e specifici. Ora concentriamoci sul 404.'
      },
      {
        type: 'paragraph',
        content: 'In sostanza, è una risorsa che al momento non è disponibile. Ma perché? Da cosa dipende? Di sicuro non è un problema di server. Altrimenti sarebbe apparso un errore 5xx (500, 503, 508). Quindi non telefonare al tuo servizio hosting insultando i loro lavoratori. Stavolta non c\'entrano nulla.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Perché appare?'
      },
      {
        type: 'paragraph',
        content: 'Ci sono alcuni casi, vediamoli:'
      },
      {
        type: 'list',
        items: [
          'Un utente ha digitato male l\'URL',
          'L\'URL è cambiato',
          'Il link che porta alla pagina è cambiato',
          'La connessione internet è assente'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come riuscire a trovare questi errori?'
      },
      {
        type: 'paragraph',
        content: 'Anche qui ci sono varie soluzioni:'
      },
      {
        type: 'paragraph',
        content: 'Screaming frog: strumento che ogni SEO dovrebbe conoscere molto bene che simula il comportamento degli spider dei motori di ricerca. Basta aggiungere il dominio nella barra principale, attendere che la scansione sia finita, andare nel riquadro a destra dello schermo, scendere con il mouse fino alla sezione "Codici di risposta" e selezionare "Errori client 4xx" per sgamare tutte le pagine interrotte del sito.'
      },
      {
        type: 'paragraph',
        content: 'Search Console: una volta entrato nel tuo account e selezionato la proprietà che vuoi controllare, vai nella sezione "Indicizzazione", clicca su "Pagine" e, nella schermata a destra, ti appariranno le pagine indicizzate in verde e, scendendo con il mouse, puoi vedere le altre pagine non indicizzate con le varie problematiche, tra cui "Non trovata (404)". Clicchi et voilà le pagine in 404.'
      },
      {
        type: 'paragraph',
        content: 'GA4: è inutile perdere tempo con Universal Analytics, tanto sta per morire, poverino. Quindi vai nel tuo account GA4 e, anche qui, seleziona la proprietà che intende controllare. Nella colonnina a sinistra dove ci sono i simboli della casa, dei grafici, clicca su "Report". Subito dopo, nella colonna a fianco, seleziona "Coinvolgimento"e, sotto, clicca su "Pagine e schermate". Ora, nella schermata centrale, sotto il grafico, a fianco "Titolo pagina e classe schermata", premi la freccetta in basso e, una volta apparso il piccolo riquadro, scrivi "Percorso pagina e classe schermata". Dopodiché, cerca il titolo della pagina 404 che hai nel tuo sito, ad esempio "Pagina non trovata", ed inseriscilo nella piccola barra di ricerca, sempre sotto il grafico (c\'è il piccolo simbolo della lente d\'ingrandimento). In questo modo hai il titolo della 404 associato a tutte le risorse in quel codice di stato.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Questa pagine/risorse le devo lasciare perdere o ripristinarle?'
      },
      {
        type: 'paragraph',
        content: 'Dipende se sono pagine importanti del tuo sito. Se appartengono ad un sito vecchio lasciato morire da anni, puoi lasciarle perdere. Così come se decidi tu stesso di eliminarle, devi solo aspettare un po\' di tempo e i motori di ricerca, si renderanno conto presto del codice di stato e rimuoveranno loro stessi le pagine dai risultati di ricerca. Certo, esegui un controllo sempre. È capitato, infatti, di trovarmi URL 404, in prima pagina Google, di pagine di domini scaduti da alcuni anni.'
      },
      {
        type: 'paragraph',
        content: 'Se invece hai bisogno di ripristinarle, correggi gli errori dell\'URL o assicurati che non sia un errore di WordPress o di qualche altro CMS. Se dopo un po\' di tempo (qualche giorno) ancora hai questo problema, puoi contattare la loro assistenza e segnalare l\'episodio.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Personalizza la tua 404'
      },
      {
        type: 'paragraph',
        content: 'In che senso personalizza? Non è una pagina di errore? Che senso ha?'
      },
      {
        type: 'paragraph',
        content: 'È lecito porsi queste domande, ma se ci rifletti un attimo, non è una sciocchezza, anzi è una chance che dai in più a quei pochi (spero per te) utenti che atterrano sul tuo sito in una pagina in 404. Se non trovano nulla, ma solo la scritta "Pagina non trovata" quando va bene, se no addirittura in inglese "Not found" con tutto lo sfondo bianco, tenderanno ad andare via da qualche tuo competitor. Altro conto è far trovare una scritta creativa. Per esempio, se hai un e-commerce di prodotti alimentari, potresti scrivere "La pagina che stavi cercando se la sono già mangiati, ma non andare via. Guarda i nostri prodotti appena creati oppure effettua una nuova ricerca." E aggiungi la barra della ricerca. Già in questo modo un utente è più invogliato a non andarsene e può concederti un\'altra opportunità. Magari, chissà, magari diventa un tuo cliente fisso.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sugli errori 404"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa significa errore 404?"
      },
      {
        "type": "paragraph",
        "content": "È il codice di stato HTTP che indica una risorsa non trovata: il server funziona, ma l'indirizzo richiesto non esiste o non è più disponibile."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come trovo le pagine 404 del mio sito?"
      },
      {
        "type": "paragraph",
        "content": "Con Screaming Frog, filtrando gli \"Errori client 4xx\", oppure in Search Console, in \"Indicizzazione\" → \"Pagine\", alla voce \"Non trovata (404)\"."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Devo per forza correggere tutti gli errori 404?"
      },
      {
        "type": "paragraph",
        "content": "No. Se sono pagine che hai eliminato tu o di un vecchio sito abbandonato, i motori di ricerca le rimuovono da soli col tempo. Vanno sistemate quelle importanti, con un redirect o ripristinandole."
      }
    ]
  },
  {
    slug: 'perche-appare-2-nell-url',
    title: 'Perché nell\'URL appare "-2"? Cause, impatto SEO e come risolverlo',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2026-05-26',
    excerpt: 'Hai notato che alcune pagine del tuo sito hanno un "-2" (o "-3", "-4"…) in fondo all\'URL? Non è un errore casuale. È il CMS che ti sta dicendo qualcosa. Vediamo cosa.',
    content: '',
    image: '/images/url-duplicato-featured.png',
    imageAiGenerated: true,
    sections: [
      {
        type: 'heading',
        level: 2,
        content: 'Cosa significa quel "-2" nell\'URL?'
      },
      {
        type: 'paragraph',
        content: 'Prima di tutto, un po\' di vocabolario. Quella parte dell\'URL che identifica una pagina specifica si chiama slug. Per esempio, nell\'indirizzo "https://www.tuosito.it/seo/guida-alla-seo", lo slug è "guida-alla-seo". È quella porzione leggibile, parlante, che dice sia agli utenti che ai motori di ricerca di cosa parla quella pagina.'
      },
      {
        type: 'paragraph',
        content: 'Quando vedi un URL tipo "https://www.tuosito.it/seo/guida-alla-seo-2", quel "-2" non lo hai messo tu (o almeno, spero di no). Lo ha aggiunto il CMS — quasi sempre WordPress, ma capita anche con Drupal, Joomla, Shopify e altri — in modo automatico, per evitare che due pagine abbiano lo stesso identico indirizzo. In sostanza, è come quando salvi due file con lo stesso nome su Windows e lui li rinomina "documento" e "documento (2)". Stessa logica, diverso contesto.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Perché il CMS genera uno slug duplicato?'
      },
      {
        type: 'paragraph',
        content: 'Le cause sono diverse, e ho visto tutte e quattro in prima persona lavorando sui siti dei miei clienti.'
      },
      {
        type: 'list',
        items: [
          'Titolo duplicato: hai creato due articoli o pagine con lo stesso titolo. WordPress genera lo slug dal titolo in automatico, quindi lo primo ottiene "guida-alla-seo", il secondo diventa "guida-alla-seo-2".',
          'Slug rigenerato dopo modifica: hai pubblicato una pagina, poi hai cambiato il titolo. WordPress a volte mantiene lo slug originale per non rompere i link esistenti, e se crei una versione nuova, questa prende il "-2".',
          'Import massivo di contenuti: stai importando post da un altro sito o da un foglio Excel con titoli identici o quasi. Il sistema disambigua in automatico e ti ritrovi con una sfilza di "-2", "-3", "-4".',
          'Bozze e pagine pubblicate in conflitto: in certi CMS, una bozza salvata e poi pubblicata di nuovo con lo stesso slug genera un doppione.'
        ]
      },
      {
        type: 'paragraph',
        content: 'Mi è capitato, lavorando su un sito di un\'agenzia immobiliare, di trovare decine di annunci con slug tipo "appartamento-in-vendita-2", "appartamento-in-vendita-3" e così via fino al "-47". Il motivo? Il cliente caricava gli annunci copiando sempre lo stesso template, titolo incluso. Risultato: quarantasette pagine con URL praticamente identici e zero riconoscibilità da parte di Google.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Che impatto ha sulla SEO?'
      },
      {
        type: 'paragraph',
        content: 'Dipende. Se si tratta di una o due pagine, Google se la cava da solo e probabilmente non noterai nulla di particolare. Ma se il problema è diffuso, gli effetti sono concreti e si fanno sentire.'
      },
      {
        type: 'paragraph',
        content: 'Il primo problema è la leggibilità. Uno slug come "servizi-seo-2" non dice niente né all\'utente né al motore di ricerca. Non descrive il contenuto, non contiene parole chiave utili, e un utente che lo vede nei risultati di ricerca difficilmente capisce di cosa tratta la pagina. Ricorda: lo slug è uno dei segnali che Google usa per interpretare la rilevanza di una pagina rispetto a una query.'
      },
      {
        type: 'paragraph',
        content: 'Il secondo problema, più sottile, riguarda il crawl budget (ovvero la quantità di pagine che Googlebot scansiona sul tuo sito in un determinato lasso di tempo). Se hai un sito con molte pagine e un bel po\' di URL con "-2" o "-3", stai sprecando crawl budget su pagine mal denominate invece di farlo usare su quelle che contano davvero. Non è un disastro per i siti piccoli, ma su siti medio-grandi inizia a pesare.'
      },
      {
        type: 'paragraph',
        content: 'Il terzo problema: se per caso hai davvero due pagine con contenuto simile (o identico) e slug simili, rischi di creare confusione su quale delle due indicizzare. Google potrebbe scegliere quella sbagliata come pagina canonica (cioè la versione "ufficiale" da mostrare nei risultati), penalizzando quella che invece volevi promuovere.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come si risolve?'
      },
      {
        type: 'paragraph',
        content: 'Prima cosa: identifica il problema. Usa Screaming Frog (il tool che simula il comportamento dei bot di scansione), fai girare il crawl sul tuo dominio e filtra gli URL che contengono "-2", "-3" e simili. Oppure usa Search Console: vai su "Indicizzazione" > "Pagine" e guarda se compaiono URL anomali tra quelli indicizzati o esclusi.'
      },
      {
        type: 'paragraph',
        content: 'Seconda cosa: decidi cosa fare con quelle pagine. Hai tre opzioni principali.'
      },
      {
        type: 'list',
        items: [
          'La pagina con "-2" è un duplicato inutile: eliminala e imposta un redirect 301 verso la pagina originale (il redirect 301 dice a Google "questa pagina è stata spostata definitivamente qui", trasferendo anche il valore SEO accumulato).',
          'La pagina con "-2" è quella giusta e quella originale è sbagliata: modifica manualmente lo slug della pagina buona, rimuovendo il "-2", e imposta il redirect dalla vecchia URL alla nuova.',
          'Le due pagine sono diverse ma trattano argomenti simili: distinguile con slug chiari e descrittivi, aggiungi il tag canonical (un\'indicazione in codice che dice a Google quale versione preferire) se necessario, e lavora sui contenuti per differenziarle.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come modificare lo slug in WordPress'
      },
      {
        type: 'paragraph',
        content: 'Se usi WordPress, modificare lo slug è semplicissimo. Entra nell\'editor del post o della pagina, guarda nella colonna di destra (o in alto, dipende dalla versione) e cerca la sezione "Permalink" o "URL". Trovi lì lo slug modificabile. Cambialo, togli il "-2", salva.'
      },
      {
        type: 'paragraph',
        content: 'Attenzione però: se la pagina era già indicizzata con il vecchio URL, devi assolutamente impostare un redirect 301 dal vecchio indirizzo al nuovo. Altrimenti Google — e gli utenti che avevano salvato il link — troveranno una pagina 404 (non trovata). In WordPress puoi farlo con plugin come Redirection o Yoast SEO Premium, oppure direttamente nel file .htaccess se il sito gira su Apache.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Fix diretto dal database: quando l\'editor non basta'
      },
      {
        type: 'paragraph',
        content: 'A volte l\'editor di WordPress non è sufficiente. Succede soprattutto quando hai decine (o centinaia) di slug da correggere, quando il CMS non ti fa modificare lo slug perché il post è bloccato, o quando il "-2" è finito direttamente nel campo post_name del database e l\'interfaccia non lo rispecchia correttamente. In questi casi, si va direttamente nel database.'
      },
      {
        type: 'paragraph',
        content: 'In WordPress, tutti i post, le pagine e i custom post type sono salvati nella tabella wp_posts (il prefisso "wp_" può variare se è stato personalizzato durante l\'installazione). Lo slug corrisponde al campo post_name. Quindi per trovare tutti i record con il problema ti basta questa query SQL:'
      },
      {
        type: 'code',
        language: 'sql',
        content: `-- Trova tutti i record con slug che termina in -2, -3, -4 ecc.
SELECT ID, post_title, post_name, post_status, post_type
FROM wp_posts
WHERE post_name REGEXP '-[0-9]+$'
  AND post_status = 'publish'
  AND post_type IN ('post', 'page');`
      },
      {
        type: 'paragraph',
        content: 'Questa query ti restituisce una lista pulita: ID, titolo, slug attuale, stato e tipo. Puoi eseguirla da phpMyAdmin (il pannello di gestione del database che trovi quasi sempre nell\'area di controllo del tuo hosting), da Adminer, o da qualsiasi client MySQL come TablePlus o DBeaver.'
      },
      {
        type: 'paragraph',
        content: 'Una volta identificati i record da correggere, puoi aggiornare lo slug direttamente. Per esempio, se vuoi rimuovere il "-2" da uno specifico post:'
      },
      {
        type: 'code',
        language: 'sql',
        content: `-- Aggiorna lo slug di un singolo post (sostituisci 42 con l'ID reale)
UPDATE wp_posts
SET post_name = 'nome-slug-corretto'
WHERE ID = 42;`
      },
      {
        type: 'paragraph',
        content: 'Se invece vuoi eliminare direttamente il post duplicato con slug "-2" (quello inutile), prima assicurati che non abbia contenuto prezioso, poi:'
      },
      {
        type: 'code',
        language: 'sql',
        content: `-- Elimina il record duplicato (sostituisci 42 con l'ID del post da rimuovere)
DELETE FROM wp_posts WHERE ID = 42;

-- Pulisci anche i metadati associati
DELETE FROM wp_postmeta WHERE post_id = 42;`
      },
      {
        type: 'paragraph',
        content: 'Attenzione: prima di eseguire qualsiasi operazione di DELETE o UPDATE sul database, fai sempre un backup. Sempre. Non è un consiglio, è una regola. Un\'operazione sbagliata sul database non si può annullare con Ctrl+Z. Dalla maggior parte dei pannelli hosting (cPanel, Plesk, Aruba, SiteGround ecc.) puoi esportare l\'intero database in formato .sql con un click da phpMyAdmin: File > Esporta. Fallo prima di toccare qualsiasi cosa.'
      },
      {
        type: 'paragraph',
        content: 'Dopo aver sistemato gli slug nel database, ricordati di impostare i redirect 301 per gli URL vecchi. Se non lo fai, chiunque avesse salvato o indicizzato il vecchio indirizzo troverà una 404. Per i redirect puoi usare il plugin Redirection su WordPress oppure aggiungerli direttamente nell\'.htaccess:'
      },
      {
        type: 'code',
        language: 'apache',
        content: `# Redirect 301 dal vecchio slug con -2 al nuovo
Redirect 301 /categoria/nome-slug-2 https://www.tuosito.it/categoria/nome-slug`
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come prevenire il problema in futuro'
      },
      {
        type: 'paragraph',
        content: 'La soluzione definitiva è semplice: non creare mai due pagine con lo stesso titolo (o con titoli talmente simili da generare lo stesso slug). Prima di pubblicare un nuovo contenuto, cerca nel CMS se esiste già qualcosa di simile. WordPress stesso ti avvisa quando stai creando uno slug già usato, ma non sempre l\'avviso è abbastanza visibile da fermare chi lavora di fretta.'
      },
      {
        type: 'paragraph',
        content: 'Se lavori con un team o gestisci un sito con molti collaboratori, stabilisci una convenzione sugli slug: ogni pagina deve avere un URL descrittivo, unico, con le parole chiave principali, senza numeri progressivi finali. Sembra una regola banale, ma ti risparmia ore di lavoro di pulizia a posteriori. E credimi, una pulizia degli URL su un sito con centinaia di pagine è una di quelle attività che nessuno vuole fare.'
      },
      {
        type: 'paragraph',
        content: 'In sintesi: il "-2" nell\'URL non è la fine del mondo, ma è un segnale che qualcosa nel processo di creazione dei contenuti non funziona come dovrebbe. Meglio intercettarlo subito, quando le pagine sono poche, che scoprirlo dopo con un\'analisi SEO quando il danno si è moltiplicato.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sul \"-2\" nell'URL"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Perché WordPress aggiunge \"-2\" all'URL?"
      },
      {
        "type": "paragraph",
        "content": "Perché esiste già un contenuto con lo stesso slug. Succede con titoli duplicati, import massivi, bozze ripubblicate o slug rigenerati dopo una modifica: il CMS aggiunge il numero per evitare che due pagine abbiano lo stesso indirizzo."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Il \"-2\" nell'URL fa male alla SEO?"
      },
      {
        "type": "paragraph",
        "content": "Su una o due pagine di solito no. Se il problema è diffuso, sì: gli slug diventano poco descrittivi, si spreca crawl budget e, se le pagine sono simili, Google può scegliere come canonica quella sbagliata."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come tolgo il \"-2\" senza perdere traffico?"
      },
      {
        "type": "paragraph",
        "content": "Modifica lo slug dall'editor (o dal database se sono tante pagine) e imposta sempre un redirect 301 dal vecchio URL al nuovo, con un plugin come Redirection o nel file .htaccess. Prima di toccare il database, fai un backup."
      }
    ]
  },
  {
    slug: 'keyword-research-google-search-console',
    title: 'Keyword research con Google Search Console: la guida pratica',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2026-05-26',
    excerpt: 'Google Search Console è spesso usata solo per controllare errori e copertura. Eppure nasconde un\'enorme quantità di dati sulle parole chiave reali con cui il tuo sito viene trovato. Ecco come sfruttarla per fare keyword research.',
    content: '',
    image: '/images/keyword-research-search-console-featured.webp',
    sections: [
      {
        type: 'paragraph',
        content: 'La maggior parte delle persone apre Google Search Console per controllare se ci sono errori di copertura o per vedere com\'è andato il traffico nell\'ultimo mese. Fine. La chiude e passa ad altro. Eppure Search Console è anche uno strumento di keyword research spesso sottovalutato, e soprattutto gratuito. Ti dà qualcosa che nessun tool a pagamento può darti: i dati reali sulle query per cui il tuo sito appare su Google. Non stime, non proiezioni. Dati.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Cos\'è il report Rendimento di Search Console e cosa misura'
      },
      {
        type: 'paragraph',
        content: 'Il report Rendimento (o "Performance" in inglese) è la sezione centrale per chi fa keyword research con Search Console. Lo trovi nella colonna sinistra, voce "Rendimento" → "Risultati della ricerca". Qui GSC ti mostra tutte le query per cui le tue pagine sono apparse nei risultati di Google, quante volte sono apparse, quante volte sono state cliccate e in che posizione media.'
      },
      {
        type: 'paragraph',
        content: 'Una precisazione importante: i dati si riferiscono alla ricerca organica su Google Search. Non include YouTube, Google Discover o Google News (che hanno i loro report separati). Per la keyword research SEO classica, ci interessa la ricerca organica.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Le quattro metriche da tenere sempre d\'occhio'
      },
      {
        type: 'paragraph',
        content: 'Nel report trovi quattro metriche principali. Ognuna racconta una storia diversa e vanno lette insieme, non singolarmente.'
      },
      {
        type: 'list',
        items: [
          'Clic totali: quante volte gli utenti hanno cliccato su un risultato del tuo sito dopo una certa query. È la metrica più vicina al traffico reale.',
          'Impressioni totali: quante volte il tuo sito è apparso nella SERP per una query, indipendentemente dal fatto che l\'utente abbia visto o scrollato fino al risultato. Un\'impressione viene contata anche se sei in posizione 47.',
          'CTR medio (Click-Through Rate): la percentuale di impressioni che si sono trasformate in clic. Se hai 1.000 impressioni e 50 clic, il CTR è 5%. Più sei in alto, più il CTR tende ad essere alto. Se sei in posizione 3 e hai un CTR del 2%, qualcosa non va nell\'headline o nella meta description.',
          'Posizione media: la posizione media del tuo sito per quella query, calcolata su tutte le impressioni del periodo selezionato. Se un giorno sei in posizione 3 e un giorno in posizione 7, la posizione media è 5. Non è la posizione esatta in questo momento: è una media storica.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come trovare keyword a bassa CTR ma alta impressione'
      },
      {
        type: 'paragraph',
        content: 'Questa è una delle analisi più utili che puoi fare con Search Console. Cerca query che ricevono molte impressioni ma pochi clic. Significa che Google ti mostra per quella keyword, ma gli utenti non cliccano sul tuo risultato. I motivi possono essere due: o sei troppo in basso nella SERP (posizione 20+), o il tuo snippet non è abbastanza convincente nonostante una posizione decente.'
      },
      {
        type: 'paragraph',
        content: 'Per trovare queste opportunità, vai nel report Rendimento, seleziona un periodo ampio (almeno 3 mesi), poi clicca sull\'intestazione "Impressioni" per ordinare la tabella dal volume più alto al più basso. Scorri le query con più impressioni e guarda la colonna CTR. Ogni volta che vedi un CTR sotto il 3% con una posizione media tra 1 e 10, hai un\'opportunità da approfondire.'
      },
      {
        type: 'paragraph',
        content: 'Mi è capitato lavorando su un blog di finanza personale: una pagina era in posizione 4 per la query "come investire 1000 euro" ma aveva un CTR del 1,8%. Il problema era il title tag: troppo generico, non comunicava la proposta di valore. Dopo averlo riscritto puntando su un beneficio concreto ("Come investire 1000 euro senza perdere soldi: guida per principianti"), il CTR è salito al 4,3% nel giro di sei settimane, senza toccare altro.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Query ad alto potenziale: come identificarle'
      },
      {
        type: 'paragraph',
        content: 'Le keyword ad alto potenziale per la keyword research sono quelle su cui non sei ancora ottimizzato ma per cui Google già ti associa. In pratica: query con posizione media tra 11 e 30 e un numero decente di impressioni. Stai già comparendo, ma nella seconda o terza pagina. Con un lavoro di ottimizzazione mirato puoi portare quelle pagine nella prima pagina, dove il traffico è.'
      },
      {
        type: 'paragraph',
        content: 'Nella tabella delle query, filtra per posizione media maggiore di 10 e minore di 30. Ordina per impressioni. Le prime righe sono le tue keyword da lavorare con priorità. Per ognuna, identifica quale pagina del tuo sito appare per quella query (clic sulla query → scheda "Pagine") e poi valuta se ottimizzare quella pagina esistente o creare un contenuto nuovo più specifico.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Analisi per pagina: capire su cosa si posiziona ogni URL'
      },
      {
        type: 'paragraph',
        content: 'Oltre all\'analisi per query, puoi fare il percorso inverso: partire da una pagina specifica e vedere per quali parole chiave si posiziona. Clicca sulla scheda "Pagine" nella tabella in basso. Seleziona una pagina. Poi torna alla scheda "Query": vedrai solo le query associate a quell\'URL.'
      },
      {
        type: 'paragraph',
        content: 'Questo mi serve moltissimo quando devo capire se una pagina è "cannibale" di un\'altra. Ho visto decine di volte due pagine diverse dello stesso sito che si contendevano le stesse query. Search Console te lo mostra in modo abbastanza chiaro: se due URL diversi appaiono per la stessa query con posizioni simili, hai un problema di keyword cannibalization da risolvere.'
      },
      {
        type: 'paragraph',
        content: 'L\'analisi per pagina è utile anche per trovare keyword secondarie che non avevi considerato in fase di scrittura. Una pagina ottimizzata per "software gestione magazzino" che riceve impressioni anche per "gestionale per magazzino piccolo" ti sta dicendo che c\'è un intento di ricerca leggermente diverso che potresti soddisfare meglio, magari aggiungendo una sezione dedicata o una FAQ.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Filtrare per dispositivo, paese e data per insight più precisi'
      },
      {
        type: 'paragraph',
        content: 'I filtri in cima al report Rendimento cambiano completamente il tipo di analisi che puoi fare. Ecco i tre più utili per la keyword research.'
      },
      {
        type: 'list',
        items: [
          'Dispositivo: confronta le performance su desktop e mobile. Spesso una pagina si posiziona bene su desktop ma molto peggio su mobile, il che può essere un segnale di problemi di UX o velocità. Anche le query cambiano: su mobile le ricerche vocali e local sono molto più frequenti.',
          'Paese: se il tuo sito riceve traffico da più mercati, filtra per paese per capire su quali keyword ti posizioni in ogni mercato. Un sito italiano che ha ambizioni di traffico dalla Svizzera o dal Belgio ha bisogno di analisi separate per le query in italiano provenienti da quei paesi.',
          'Data: confronta due periodi (usa il filtro "Confronta") per vedere quali query hanno guadagnato o perso posizioni dopo un aggiornamento dell\'algoritmo o dopo aver modificato una pagina. È il modo più rapido per verificare se un\'ottimizzazione ha funzionato.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come usare i dati di Search Console per aggiornare contenuti esistenti'
      },
      {
        type: 'paragraph',
        content: 'Uno dei casi d\'uso più potenti di questa keyword research è l\'ottimizzazione dei contenuti già pubblicati. Il processo che seguo io è questo: prendo le pagine che hanno più di 6 mesi di vita, vado nel report per pagina in Search Console, guardo le query per cui si posizionano e identifico quelle con buone impressioni ma posizione media tra 15 e 40.'
      },
      {
        type: 'paragraph',
        content: 'Se una query ha impressioni significative ma stai in posizione 25, probabilmente il tuo contenuto la tratta in modo superficiale o non ha un\'intera sezione dedicata. La soluzione non è riscrivere tutto: spesso basta aggiungere un paragrafo con quella keyword come H3, rispondere in modo più esplicito all\'intento di ricerca, e magari aggiungere qualche link interno da pagine più autorevoli del sito.'
      },
      {
        type: 'paragraph',
        content: 'Ho usato questa tecnica su un sito di ricette: una pagina sulla pasta al forno riceveva impressioni per "pasta al forno senza besciamella" ma era in posizione 34. Ho aggiunto una variante della ricetta senza besciamella con la sua sezione dedicata. Nel giro di un mese quella query era passata in posizione 8, con un incremento di traffico organico sulla pagina del 60%.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'I limiti di Search Console che devi conoscere'
      },
      {
        type: 'paragraph',
        content: 'Search Console è potente, ma non è uno strumento perfetto. Conoscere i suoi limiti ti evita di prendere decisioni basate su dati mal interpretati.'
      },
      {
        type: 'list',
        items: [
          'Dati aggregati, non a livello utente: GSC non ti dice quante persone distinte hanno cercato una query, ma quante sessioni totali hanno generato quella query. Se un utente cerca la stessa cosa due volte, sono due impressioni.',
          'Query anonimizzate: le query con pochissime ricerche vengono raggruppate sotto "[altri]" per motivi di privacy. Non vedrai mai le query ultra-long-tail con zero o pochissimi dati.',
          'Finestra temporale massima di 16 mesi: non puoi andare oltre. Per analisi storiche più lunghe devi esportare i dati periodicamente e conservarli tu.',
          'Posizioni e impression possono variare: Google campiona i dati e non registra ogni singola impressione in tempo reale. I dati degli ultimi 2-3 giorni sono spesso incompleti. Lavora sempre su periodi di almeno 28 giorni.',
          'Non mostra la difficoltà della keyword: GSC ti dice dove sei, non quanto è difficile scalare. Per questo aspetto hai bisogno di strumenti come Semrush, Ahrefs o Seozoom.'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Un flusso di lavoro pratico per la keyword research mensile'
      },
      {
        type: 'paragraph',
        content: 'Ecco il processo che uso ogni mese con i clienti, adattabile a siti di qualsiasi dimensione. Non serve più di un\'ora al mese per eseguirlo.'
      },
      {
        type: 'list',
        items: [
          'Apri il report Rendimento con un range di 3 mesi. Clicca su "Impressioni" per ordinare dal volume più alto.',
          'Esporta la tabella in CSV (pulsante Esporta in alto a destra). Apri il file in Google Sheets o Excel.',
          'Aggiungi una colonna "Opportunità" con una formula che evidenzia le righe con impressioni > 100, CTR < 3% e posizione media < 20. Queste sono le tue priorità immediate.',
          'Aggiungi una seconda colonna per le query in posizione tra 11 e 30 con impressioni > 50. Queste sono le keyword su cui investire nelle settimane successive.',
          'Per ciascuna keyword prioritaria, vai nel report per pagina di GSC e identifica quale URL si posiziona. Segna l\'URL e l\'azione da fare: ottimizzare lo snippet, arricchire il contenuto, o creare una pagina nuova.',
          'Confronta con il mese precedente usando il filtro "Confronta". Verifica se le ottimizzazioni del mese scorso hanno prodotto risultati. Se la posizione è migliorata ma il CTR non è cambiato, il problema è lo snippet. Se la posizione non è cambiata, rivedi il contenuto.'
        ]
      },
      {
        type: 'paragraph',
        content: 'Search Console non sostituisce un tool di keyword research dedicato per la fase di pianificazione iniziale, ma per l\'ottimizzazione continuativa di un sito già attivo è probabilmente lo strumento più preciso che hai a disposizione. Perché lavora sui tuoi dati reali, non su stime di mercato.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sulla keyword research con Search Console"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Si può fare keyword research con Google Search Console?"
      },
      {
        "type": "paragraph",
        "content": "Sì, soprattutto su un sito già attivo. Il report \"Rendimento\" → \"Risultati della ricerca\" mostra le query reali per cui il sito appare su Google, con clic, impressioni, CTR e posizione media."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come trovo le keyword con più potenziale?"
      },
      {
        "type": "paragraph",
        "content": "Cerca le query con posizione media tra 11 e 30 e un buon numero di impressioni: Google ti associa già a quelle ricerche, ma sei in seconda o terza pagina. Con un'ottimizzazione mirata puoi portarle in prima."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa significa un CTR basso con una buona posizione?"
      },
      {
        "type": "paragraph",
        "content": "Che Google ti mostra, ma gli utenti non cliccano. Se il CTR è sotto il 3% con posizione media tra 1 e 10, di solito il problema è lo snippet: title o meta description poco convincenti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quanti mesi di dati conserva Search Console?"
      },
      {
        "type": "paragraph",
        "content": "16 mesi. Per analisi storiche più lunghe devi esportare i dati periodicamente e conservarli tu."
      }
    ]
  },
  {
    slug: 'modificare-una-pagina-senza-perdere-il-posizionamento-seo',
    title: 'Come modificare una pagina senza perdere il posizionamento SEO (e cosa c\'entra Fantozzi)',
    category: 'seo',
    subcategory: 'technical-seo',
    date: '2026-07-08',
    excerpt: 'L\'URL non cambia, niente redirect, eppure Google può trattare la tua pagina restyling come se fosse nuova di zecca. La soluzione? Fare come Fantozzi con le polpette di Bavaria: poco alla volta, senza farsi beccare da Birkermaier.',
    content: '',
    image: '/images/modificare-pagina-senza-perdere-posizionamento-featured.png',
    imageAiGenerated: true,
    sections: [
      {
        type: 'paragraph',
        content: 'Uno degli equivoci più diffusi tra chi gestisce un sito, e purtroppo anche tra qualche sviluppatore, è pensare che se l\'URL di una pagina resta identico, allora per Google è tutto sotto controllo. Nessun redirect da fare, nessun 301, nessuna paura: stesso indirizzo, stessa pagina, stessa storia. Sbagliato. O meglio: sbagliato quando la "manutenzione" si trasforma in uno stravolgimento totale fatto in un colpo solo.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'L\'URL resta lo stesso, ma per Google la pagina può essere un\'altra'
      },
      {
        type: 'paragraph',
        content: 'Cambiare il builder da Elementor a Divi (o viceversa), riscrivere buona parte dei testi, sostituire le immagini, ristrutturare div e span, cambiare l\'ordine delle sezioni: preso singolarmente ognuno di questi interventi è normale amministrazione. Fatto tutto insieme, nello stesso giorno, sulla stessa pagina che magari da mesi occupa una buona posizione, è un altro discorso. Google non ha bisogno di un cambio di URL per accorgersi che quella pagina non è più la stessa che aveva scansionato, indicizzato e premiato. Gli basta confrontare il "prima" e il "dopo" e trovare troppe poche somiglianze. E quando questo succede, il posizionamento che si era guadagnato con quella versione precedente della pagina non è garantito passi in eredità automaticamente alla nuova.'
      },
      {
        type: 'paragraph',
        content: 'Per questo, prima ancora di toccare virgola o pixel, il primo passo è sempre lo stesso: capire dove sta esattamente quella pagina in questo momento. Per quali parole chiave si posiziona, con che volume di ricerca, in che posizione media, e soprattutto quali elementi del contenuto (title, H1, primi paragrafi, immagini con alt testuali pertinenti) stanno probabilmente contribuendo a quel posizionamento. Senza questa fotografia iniziale, il restyling è una scommessa alla cieca.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'La lezione che Fantozzi ha imparato a sue spese'
      },
      {
        type: 'paragraph',
        content: 'C\'è una scena in "Fantozzi contro tutti" che uso spesso per spiegare questo concetto ai clienti, e che puntualmente li fa ridere prima di farli riflettere. Fantozzi è "detenuto" in una clinica per dimagrire, e il professor Birkermaier, a cena, lo sottopone a un test crudele: mangia davanti a lui le polpette di Bavaria al provolone, per vedere se Fantozzi riesce a resistere alla tentazione. Fantozzi, ovviamente, non resiste: comincia a rubarne qualcuna dal piatto del professore, con metodo, una polpetta alla volta, con calma, senza dare nell\'occhio, aspettando il momento giusto tra una battuta e l\'altra. Funziona, per un po\'. Poi la fame (o l\'ingordigia) ha la meglio: Fantozzi perde la pazienza, molla la strategia del "poco alla volta" e si fionda a mangiarne una manciata tutta insieme. Ed è lì che Birkermaier alza lo sguardo, se ne accorge, e lo punisce sonoramente.'
      },
      {
        type: 'image',
        src: '/images/fantozzi-polpette-birkermaier.jpeg',
        alt: 'Fantozzi ruba le polpette di Bavaria dal piatto del professor Birkermaier: modificare una pagina a piccoli passi per non perdere il posizionamento SEO'
      },
      {
        type: 'paragraph',
        content: 'Ecco, Google è un po\' il professor Birkermaier del posizionamento. Se togli una polpetta alla volta, cioè fai una modifica piccola oggi, aspetti qualche giorno che l\'algoritmo la digerisca e la accetti, poi ne fai un\'altra piccola, difficilmente si accorge di qualcosa di anomalo: per lui è la normale evoluzione di una pagina viva. Ma se stravolgi tutto in un colpo solo, layout, testi, immagini, struttura, è come se ti fiondassi sul piatto con tutte e due le mani: il rischio è che Google faccia esattamente quello che ha fatto Birkermaier con Fantozzi. Ti guarda, capisce che stai approfittando, e ti punisce togliendoti quello che avevi. Nel nostro caso, non un ceffone, ma qualche posizione persa in SERP.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Il caso reale: dalla prima pagina di Google alla terza in pochi giorni'
      },
      {
        type: 'paragraph',
        content: 'Mi è capitato con un cliente posizionato primo su Google per una keyword con un volume di ricerca di circa 1.300 ricerche al mese: non altissimo, ma nemmeno trascurabile, e con una concorrenza discreta, non spietata ma nemmeno banale da scavalcare. Il cliente, giustamente entusiasta dei risultati, ha voluto fortemente un restyling grafico completo della pagina: nuovo builder, nuova impaginazione, testi in gran parte riscritti, immagini tutte sostituite, spaziature e struttura HTML rifatte da capo. Tutto insieme, tutto subito, perché "tanto l\'URL resta lo stesso, quindi non cambia niente per Google", mi ha detto.'
      },
      {
        type: 'paragraph',
        content: 'Avevo consigliato di procedere per gradi. Non è stato possibile, per tempistiche e per l\'entusiasmo (comprensibile) del cliente nel voler vedere subito la nuova veste grafica online. Risultato: nel giro di pochi giorni, la pagina è passata dalla prima posizione in prima pagina alla terza pagina dei risultati di Google. Nessun errore tecnico, nessun problema di crawl, nessuna penalizzazione manuale: semplicemente, Google ha ricalcolato la rilevanza di quella pagina come se fosse un contenuto sostanzialmente nuovo, senza più tutti i segnali accumulati nel tempo dalla versione precedente. La stessa identica lezione di Birkermaier, applicata al posizionamento organico. E poteva andare peggio: tra i miei [casi studio SEO](/casi-studio-seo/) c\'è un sito che, rifatto da capo, ha perso tutto il blog.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come fare un restyling senza che Google se ne accorga (troppo)'
      },
      {
        type: 'paragraph',
        content: 'Il metodo che uso da allora, e che consiglio sempre quando una pagina già posizionata deve cambiare pelle, è questo:'
      },
      {
        type: 'list',
        items: [
          'Prima di tutto, fotografa lo stato attuale: posizione media, keyword principali e secondarie, CTR, quali blocchi di testo e quali immagini stanno probabilmente portando valore SEO (title, H1, primi 200-300 caratteri, alt text).',
          'Dividi il restyling in fasi piccole e autonome: prima solo le immagini, poi solo qualche paragrafo di testo, poi la struttura di div e span, poi il resto. Mai tutto insieme.',
          'Tra una fase e l\'altra, lascia passare qualche giorno (4-7 giorni è un buon punto di partenza) senza toccare nient\'altro sulla pagina, così Google ha il tempo di scansionare, digerire e "accettare" la singola modifica.',
          'Mantieni fissi gli elementi che sai portare il posizionamento (title tag, H1, keyword principale nei primi paragrafi) fino a quando non hai la certezza che il resto delle modifiche non abbia impattato negativamente.',
          'Dopo ogni fase, controlla Search Console: se noti cali di impressioni o posizione media sulla query principale, fermati e lascia stabilizzare prima di procedere con la fase successiva.',
          'Solo alla fine, quando tutte le singole modifiche sono state digerite senza scossoni, valuta se intervenire anche su title e H1, che restano gli elementi più delicati da toccare su una pagina già ben posizionata.'
        ]
      },
      {
        type: 'paragraph',
        content: 'Non è la soluzione più veloce, e capisco benissimo la frustrazione di chi ha appena investito soldi in un nuovo restyling e lo vuole vedere online subito, in tutto il suo splendore. Ma se quella pagina porta clienti reali grazie a un posizionamento conquistato in mesi o anni di lavoro, vale la pena avere la pazienza che Fantozzi non ha avuto con quelle polpette. Meglio una polpetta alla volta, con calma, che ritrovarsi puniti mentre si ha ancora la bocca piena.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sul restyling di una pagina posizionata"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Se l'URL non cambia, posso rifare una pagina senza rischi SEO?"
      },
      {
        "type": "paragraph",
        "content": "No. Google non ha bisogno di un cambio di URL per accorgersi che la pagina è diversa: se testi, immagini e struttura cambiano tutti insieme, può trattarla come un contenuto nuovo e il posizionamento precedente non è garantito."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quanto aspettare tra una modifica e l'altra?"
      },
      {
        "type": "paragraph",
        "content": "Un buon punto di partenza è lasciar passare 4-7 giorni tra una fase e l'altra, senza toccare altro sulla pagina, e controllare in Search Console che impressioni e posizione media non calino prima di andare avanti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quali elementi conviene toccare per ultimi?"
      },
      {
        "type": "paragraph",
        "content": "Title tag e H1, insieme alla keyword principale nei primi paragrafi. Sono gli elementi più delicati su una pagina già posizionata, quindi vanno modificati solo quando tutte le altre modifiche sono state assorbite senza scossoni."
      }
    ]
  },
  {
    slug: 'keyword-a-tempo-determinato-seo-editoriale',
    title: 'Keyword a tempo determinato: quando la SEO non fa in tempo a misurare la realtà',
    category: 'seo',
    subcategory: 'copywriting',
    image: '/images/keyword-a-tempo-determinato-featured.png',
    imageAiGenerated: true,
    date: '2026-07-13',
    excerpt: 'Le keyword a tempo determinato nascono con una notizia e spariscono in poche ore: i tool non le vedono, ma il traffico sì.',
    content: '',
    sections: [
      {
        type: 'paragraph',
        content: 'Negli ultimi tempi mi sono trovato a riflettere su un fenomeno SEO tanto reale quanto sfuggente: quello delle keyword a tempo determinato. Parlo di quelle ricerche che nascono di colpo, bruciano in fretta e spariscono nel giro di poche ore o pochi giorni. Query che non esistono per nessun tool di keyword research, ma che esistono eccome per le persone, per Google, e per chi sa osservare i dati in tempo reale.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Tutto è partito da un fatto accaduto a Cosenza'
      },
      {
        type: 'paragraph',
        content: 'Pochi giorni fa, nella mia città, è successa una cosa terribile: una neonata è stata rapita da una clinica molto conosciuta. Un fatto che ha sconvolto l\'intera comunità, che ha iniziato a cercare notizie ovunque, con urgenza e apprensione.'
      },
      {
        type: 'paragraph',
        content: 'Lavorando nel digitale per una testata locale, ho seguito da vicino la copertura dell\'evento. Abbiamo scritto articoli tempestivi, aggiornato costantemente le informazioni e, naturalmente, curato anche l\'ottimizzazione SEO.'
      },
      {
        type: 'paragraph',
        content: 'Mi sono subito accorto di una cosa interessante. In Google Analytics 4 il traffico organico esplodeva: tantissime persone ci trovavano su Google cercando notizie su quanto accaduto. Eppure, quando sono andato a verificare su strumenti come Seozoom, Keyword Surfer o il Pianificatore di parole chiave di Google Ads, ho trovato il vuoto. Nessuna delle query principali aveva volume di ricerca.'
      },
      {
        type: 'paragraph',
        content: '"Neonata rapita a Cosenza", "bambina Sofia rapita clinica", "rapimento ospedale Cosenza"... tutte queste parole chiave, che nella realtà generavano traffico vero, non esistevano per i tool. Zero.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Le keyword a tempo determinato esistono, anche se i tool non le vedono'
      },
      {
        type: 'paragraph',
        content: 'Questo episodio mi ha portato a formalizzare un concetto che probabilmente molti professionisti SEO conoscono già in pratica, ma che raramente viene chiamato per nome: quello delle keyword effimere, legate al tempo. Io le chiamo "keyword a tempo determinato".'
      },
      {
        type: 'paragraph',
        content: 'Sono tutte quelle query che nascono in risposta a un fatto, a un evento, a una notizia. Hanno un picco breve ma intensissimo, poi si dissolvono. Non hanno bisogno di storicità, né di intenzione d\'acquisto. Sono impulsi collettivi di ricerca, figli del bisogno immediato di sapere, capire, informarsi.'
      },
      {
        type: 'paragraph',
        content: 'Il punto è che gli strumenti di keyword research si basano su medie mensili o annuali. Sono pensati per contenuti stabili, duraturi, ricorrenti. Ma la realtà, a volte, corre più veloce. Google lo sa e reagisce, mostrando in SERP i contenuti più tempestivi. I tool, invece, arrivano tardi, quando ormai tutto è già finito.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Fare SEO in ambito editoriale è anche questo'
      },
      {
        type: 'paragraph',
        content: 'Chi lavora nel giornalismo digitale sa bene che non si vive solo di contenuti evergreen. Certo, gli articoli che spiegano come ottenere un bonus, come fare la dichiarazione dei redditi o quando cambiano gli orari dei mezzi pubblici sono importanti e generano visite per mesi.'
      },
      {
        type: 'paragraph',
        content: 'Ma ci sono momenti in cui serve essere sul pezzo, nell\'esatto istante in cui qualcosa accade. E lì non c\'è keyword research che tenga: c\'è solo la capacità di leggere la realtà, ascoltare il territorio e scrivere con lucidità e rapidità.'
      },
      {
        type: 'paragraph',
        content: 'In quei momenti si fa SEO d\'istinto. Si sceglie il titolo giusto, la combinazione di parole più naturale, quella che gli utenti potrebbero digitare d\'impulso su Google. E, spesso, si viene premiati.'
      },
      {
        type: 'heading',
        level: 2,
        content: 'Come intercettare le keyword a tempo determinato'
      },
      {
        type: 'paragraph',
        content: 'Non esiste un tool magico per questo tipo di query, ma esistono segnali che, se osservati con costanza, ti permettono di arrivare prima degli altri:'
      },
      {
        type: 'list',
        items: [
          'Google Trends in tempo reale, per cogliere le impennate di ricerca sul nascere.',
          'Notifiche dai social (X, gruppi Facebook locali, canali Telegram) dove la notizia circola prima ancora di essere scritta.',
          'Fonti ufficiali come ANSA, agenzie di stampa e comunicati delle forze dell\'ordine.',
          'Osservazione diretta del comportamento utente in Google Analytics 4, per accorgersi in tempo reale di un picco di traffico organico anomalo.',
          'Titoli scritti con le parole giuste, quelle che un utente digiterebbe d\'istinto, anche se "non esistono nei tool".'
        ]
      },
      {
        type: 'heading',
        level: 2,
        content: 'Una SEO che sa stare nel tempo giusto'
      },
      {
        type: 'paragraph',
        content: 'Le keyword a tempo determinato esistono eccome. Sono solo invisibili agli strumenti, non agli occhi di chi vive sul territorio e sa leggere i segnali. La sfida, per chi lavora nel digitale e nell\'editoria, è essere presenti nel momento giusto, anche senza numeri di supporto a dartela vinta in anticipo. Perché a volte il valore di una parola chiave non si misura in volumi, ma nell\'urgenza con cui viene cercata.'
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sulle keyword a tempo determinato"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa sono le keyword a tempo determinato?"
      },
      {
        "type": "paragraph",
        "content": "Sono le query che nascono di colpo in risposta a un fatto, a un evento o a una notizia, hanno un picco breve e intenso e poi spariscono nel giro di ore o giorni."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Perché i tool di keyword research non le vedono?"
      },
      {
        "type": "paragraph",
        "content": "Perché si basano su medie mensili o annuali di volume di ricerca. Una query che vive per due giorni non fa in tempo a comparire nei dati, anche se nel frattempo porta traffico vero."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come si intercettano le keyword legate a una notizia?"
      },
      {
        "type": "paragraph",
        "content": "Con i segnali in tempo reale: Google Trends, i social e i gruppi locali dove la notizia circola per prima, le fonti ufficiali, il report in tempo reale di GA4. Poi scrivendo titoli con le parole che un utente digiterebbe d'istinto."
      }
    ]
  },
  {
    "slug": "remarketing-meta-ads-usa-come-suggerimento",
    "title": "Remarketing su Meta Ads: perché spuntare \"Usa come suggerimento\"",
    "category": "meta-ads",
    "subcategory": "strategie-meta-ads",
    "image": "/images/meta-ads-usa-come-suggerimento-esclusione.png",
    "date": "2026-10-09",
    "excerpt": "C'è una casella, nel gruppo di inserzioni, che quasi tutti spuntano senza pensarci: \"Usa come suggerimento\". Eppure è quella che può salvare il remarketing di chi non ha milioni di visite.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Uno degli equivoci più diffusi su Meta Ads è che il remarketing serva solo a inseguire chi ti conosce già: ha visitato il sito, ha messo un like alla pagina, ha guardato un video. Vero, ma solo a metà. Se il tuo sito fa qualche migliaio di visite al mese, il pubblico di remarketing \"puro\" è talmente piccolo che dopo una settimana le stesse persone vedono il tuo annuncio per la decima volta. E smettono di guardarlo."
      },
      {
        "type": "paragraph",
        "content": "La soluzione sta in una casella che quasi tutti spuntano (o tolgono) senza farci troppo caso: \"Usa come suggerimento\". Vediamo cosa fa davvero e perché, secondo me, è uno degli strumenti più sottovalutati di Meta Ads."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa fa la casella \"Usa come suggerimento\"?"
      },
      {
        "type": "paragraph",
        "content": "Quando nel gruppo di inserzioni inserisci un pubblico personalizzato (visitatori del sito, persone che hanno interagito con la pagina Facebook o con il profilo Instagram, una lista clienti) e lasci spuntato \"Usa come suggerimento\", stai dicendo a Meta una cosa precisa: parti da queste persone, ma non fermarti a loro."
      },
      {
        "type": "paragraph",
        "content": "L'algoritmo usa il pubblico che gli hai indicato come punto di partenza (tecnicamente è un input del pubblico Advantage+, cioè il sistema di targeting automatico di Meta). Prima mostra le inserzioni alle persone che ci sono dentro e, quando vede la possibilità di ottenere risultati migliori, si allarga a persone che somigliano a loro per comportamento e interessi. Lo dice anche la descrizione sotto la casella: \"Raggiungeremo anche i gruppi di pubblico simili quando c'è la possibilità di ottenere risultati migliori\"."
      },
      {
        "type": "paragraph",
        "content": "Se invece togli la spunta, il pubblico diventa un recinto: Meta mostrerà le inserzioni solo a chi è dentro quella lista. Ed è lì che, su un sito piccolo, il remarketing si strozza."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "La lista degli invitati di un matrimonio calabrese"
      },
      {
        "type": "paragraph",
        "content": "Per spiegarlo ai clienti uso sempre lo stesso esempio. Pensa alla lista degli invitati di un matrimonio qui al Sud. Sulla carta ci sono i parenti stretti e gli amici. Poi il giorno del matrimonio arrivano anche i cugini dei cugini, il collega del testimone, la vicina di casa della nonna. Nessuno li aveva messi in lista, ma somigliano talmente tanto agli invitati che nessuno si stupisce di vederli. Anzi, spesso sono quelli che ballano di più."
      },
      {
        "type": "paragraph",
        "content": "Ecco, \"Usa come suggerimento\" trasforma il tuo pubblico personalizzato nella lista degli invitati: il punto di partenza, non il limite. Meta fa entrare anche i cugini dei cugini, cioè persone che non ti conoscono ancora ma assomigliano molto a chi ti conosce già."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Inclusione ed esclusione non funzionano allo stesso modo"
      },
      {
        "type": "paragraph",
        "content": "Qui c'è un dettaglio che vedo sbagliare spesso. La casella \"Usa come suggerimento\" riguarda i pubblici che includi. I pubblici personalizzati che escludi restano invece un vincolo rigido: se escludi una lista, Meta non mostrerà l'inserzione a quelle persone, suggerimento o no."
      },
      {
        "type": "paragraph",
        "content": "Tornando al matrimonio: la lista degli invitati è flessibile, ma la lista di chi non deve entrare (l'ex della sposa, per dire) è consegnata al buttafuori. E il buttafuori non fa eccezioni."
      },
      {
        "type": "image",
        "src": "/images/meta-ads-usa-come-suggerimento-esclusione.png",
        "alt": "Remarketing su Meta Ads: gruppo di inserzioni con lista clienti in esclusione e casella Usa come suggerimento spuntata"
      },
      {
        "type": "paragraph",
        "content": "Nello screenshot, per esempio, ho escluso una lista clienti con tutti i lead già raccolti (lead_tutti_meta.csv). Quelle persone non vedranno l'annuncio: ci hanno già lasciato i loro contatti e non ha senso pagare per riportarle sul modulo. Attenzione però a un dettaglio che Meta stesso segnala: l'associazione della lista ai profili può richiedere fino a 3 giorni. Nel frattempo puoi pubblicare, ma l'esclusione potrebbe non essere ancora completa. E vale solo per le persone che Meta riesce effettivamente ad abbinare a un profilo: chi si è registrato con un'email diversa da quella del suo account Facebook o Instagram può sfuggire al buttafuori."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Perché il remarketing classico non funziona su un sito piccolo"
      },
      {
        "type": "paragraph",
        "content": "Facciamo due conti. Un sito con 3.000 visite al mese, togliendo chi naviga con i cookie rifiutati e chi Meta non riesce ad associare a un profilo, ti lascia un pubblico di remarketing di qualche centinaio di persone. Anche aggiungendo chi ha interagito con la pagina Facebook e con il profilo Instagram, raramente si superano poche migliaia di utenti."
      },
      {
        "type": "paragraph",
        "content": "Con numeri del genere succedono tre cose:"
      },
      {
        "type": "list",
        "items": [
          "Frequenza alle stelle: le stesse persone vedono lo stesso annuncio troppe volte, e dopo un po' smettono di notarlo (o peggio, lo nascondono).",
          "Costi che salgono: su un pubblico minuscolo Meta ha poco margine di ottimizzazione e il costo per risultato cresce.",
          "Fase di apprendimento infinita: l'algoritmo ha bisogno di un certo numero di conversioni a settimana per stabilizzarsi. Su poche centinaia di persone quel numero non arriva mai."
        ]
      },
      {
        "type": "paragraph",
        "content": "E se pensavi di dividere ulteriormente il pubblico per regione o per città, dimenticalo. Quella segmentazione ha senso solo se il sito ha volumi enormi, del tipo milioni di visite. Per tutti gli altri, spezzettare un pubblico già piccolo vuol dire affamare l'algoritmo."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Il remarketing su base nazionale, con i pubblici come suggerimento"
      },
      {
        "type": "paragraph",
        "content": "Il metodo che uso, quando il sito non ha numeri da grande e-commerce, è questo:"
      },
      {
        "type": "list",
        "items": [
          "Località: tutta Italia (o il paese in cui vendi). Niente regioni o città, a meno che il servizio non sia davvero locale.",
          "Pubblici in inclusione: visitatori del sito degli ultimi 180 giorni, persone che hanno interagito con la pagina Facebook e con il profilo Instagram negli ultimi 365 giorni, e chi ha compiuto azioni sul sito (visualizzazione di un prodotto, aggiunta al carrello, invio di un modulo).",
          "Casella \"Usa come suggerimento\": spuntata. È lei che permette a Meta di partire da queste persone e allargarsi a chi gli somiglia.",
          "Pubblici in esclusione: clienti e lead già acquisiti, caricati come lista clienti o tramite l'evento di conversione del pixel. Così il budget va a chi non ha ancora convertito.",
          "Creatività: devono funzionare sia per chi ti conosce già sia per chi ti vede per la prima volta. Niente \"Ti sei dimenticato qualcosa nel carrello?\": il cugino del cugino non ha mai visto il tuo carrello."
        ]
      },
      {
        "type": "paragraph",
        "content": "In pratica, è una campagna a metà tra remarketing e acquisizione. Il primo segnale che dai all'algoritmo è caldo, perché arriva da persone che ti hanno già cercato. Poi è Meta a trovare le persone simili, su scala nazionale, con abbastanza spazio per ottimizzare."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Che differenza c'è con un pubblico lookalike?"
      },
      {
        "type": "paragraph",
        "content": "A questo punto la domanda viene spontanea: ma allora non è un lookalike? Ci somiglia molto, ma con una differenza importante."
      },
      {
        "type": "paragraph",
        "content": "Il lookalike (pubblico simile) di solito si costruisce partendo dagli acquirenti: persone che hanno già comprato quel prodotto o quel servizio. Meta cerca altre persone con caratteristiche simili e, di norma, le persone del pubblico di origine non sono il bersaglio della campagna."
      },
      {
        "type": "paragraph",
        "content": "Con i pubblici come suggerimento succede il contrario. Le persone che hanno interagito con te sono il primo gruppo a cui Meta mostra le inserzioni, e solo dopo si allarga. E il segnale di partenza non è \"ha comprato\", ma \"ha mostrato interesse per te\": ha visitato il sito, ha guardato un reel, ha scritto un commento, ha aggiunto qualcosa al carrello. Un pubblico più ampio di quello degli acquirenti, ma anche molto più caldo di un pubblico freddo per interessi."
      },
      {
        "type": "paragraph",
        "content": "Per i siti piccoli è proprio questo il vantaggio: gli acquirenti sono pochi, spesso troppo pochi per costruire un buon lookalike (Meta chiede almeno 100 persone in un paese, ma con qualche migliaio si lavora molto meglio). Le persone che hanno interagito, invece, ce le hai quasi sempre. Da notare anche che, per molti obiettivi di campagna, Meta oggi usa i lookalike stessi come suggerimento e non come confine rigido: un motivo in più per partire dal segnale più ricco che hai."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come capire se sta funzionando"
      },
      {
        "type": "paragraph",
        "content": "Il rischio di un pubblico che si allarga è non sapere più a chi stai parlando. Per tenerlo sotto controllo, nelle impostazioni dell'account pubblicitario puoi definire i segmenti di pubblico (clienti esistenti e pubblico coinvolto). Poi, nel Gestore inserzioni, usa la suddivisione per segmento di pubblico per vedere quanta parte del budget va a chi ti conosceva già e quanta a persone nuove, con i rispettivi costi per risultato."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Meglio una lista flessibile che una festa vuota"
      },
      {
        "type": "paragraph",
        "content": "Un remarketing rigido, su un sito con poche migliaia di visite, è come un matrimonio con quindici invitati in una sala da trecento posti: tutti ti conoscono, ma la festa non decolla. Lasciare che Meta faccia entrare anche i cugini dei cugini, tenendo il buttafuori fermo sulle esclusioni, è spesso il modo più semplice per riempire la sala con le persone giuste."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti su \"Usa come suggerimento\""
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cosa succede se spunto \"Usa come suggerimento\" su un pubblico personalizzato?"
      },
      {
        "type": "paragraph",
        "content": "Meta mostra le inserzioni prima alle persone del pubblico che hai indicato e poi, quando vede la possibilità di ottenere risultati migliori, si allarga a persone simili. Se togli la spunta, il pubblico diventa un limite rigido."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "I pubblici esclusi vengono rispettati anche con \"Usa come suggerimento\"?"
      },
      {
        "type": "paragraph",
        "content": "Sì. La casella riguarda solo i pubblici che includi. Quelli che escludi restano un vincolo rigido, con un limite: Meta esclude solo le persone che riesce ad abbinare a un profilo, e l'abbinamento di una lista clienti può richiedere fino a 3 giorni."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Che differenza c'è con un pubblico lookalike?"
      },
      {
        "type": "paragraph",
        "content": "Il lookalike di solito parte dagli acquirenti e cerca persone simili, senza mostrare le inserzioni al pubblico di origine. Con i pubblici come suggerimento, invece, le persone che hanno interagito con te sono le prime a vedere le inserzioni, e solo dopo Meta si allarga."
      }
    ]
  },
  {
    "slug": "strategie-remarketing-google-ads-meta-ads-email",
    "title": "Strategie di remarketing: come le uso su Google Ads, Meta Ads e email",
    "category": "google-ads",
    "image": "/images/strategie-remarketing-featured.png",
    "imageAiGenerated": true,
    "date": "2026-10-27",
    "excerpt": "Hai mai avuto la sensazione che una scarpa vista online ti segua per tre settimane? Quello è remarketing. Fatto male, però. Vediamo come si fa bene.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Uno degli equivoci più diffusi sul remarketing è che basti \"inseguire\" chi è passato dal sito. Metti il pixel, crei un pubblico di tutti i visitatori degli ultimi 30 giorni, lanci una campagna e aspetti le vendite. Fine."
      },
      {
        "type": "paragraph",
        "content": "Ecco, no. Quello è il modo più rapido per spendere soldi mostrando lo stesso annuncio a chi ha già comprato, a chi è finito sul sito per sbaglio e a chi cercava il tuo numero di telefono per lamentarsi."
      },
      {
        "type": "paragraph",
        "content": "Le strategie di remarketing che funzionano partono da un'idea più semplice: non tutti quelli che ti hanno conosciuto sono uguali. C'è chi ha letto un articolo, chi ha guardato un prodotto, chi lo ha messo nel carrello, chi ha chiesto un preventivo e poi è sparito. Ognuno di loro merita un messaggio diverso, in un momento diverso, sul canale giusto."
      },
      {
        "type": "paragraph",
        "content": "In questo articolo ti racconto come imposto il remarketing su tre canali: [Google Ads](/google-ads-specialist/), [Meta Ads](/meta-ads-specialist/) ed email marketing. Non è un manuale completo di ogni impostazione. È quello che uso davvero, con i clienti, e quello che ho smesso di fare."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cos'è il remarketing (e cosa non è)"
      },
      {
        "type": "paragraph",
        "content": "Il remarketing (o retargeting, i due termini nella pratica si usano come sinonimi) è la possibilità di mostrare un messaggio a persone che hanno già avuto un contatto con te: hanno visitato il sito, guardato un video, aperto un modulo, comprato qualcosa, lasciato la propria email."
      },
      {
        "type": "paragraph",
        "content": "Per spiegarlo ai clienti uso sempre la stessa immagine: il barista sotto casa."
      },
      {
        "type": "paragraph",
        "content": "Il barista bravo si ricorda come prendi il caffè. Non ti chiede ogni mattina \"desidera qualcosa?\", ma neanche ti rincorre fino alla macchina urlando \"sicuro che non vuoi un cornetto?\". Sa chi sei, sa cosa ti piace e ti propone la cosa giusta quando entri."
      },
      {
        "type": "paragraph",
        "content": "Il remarketing fatto male è il commesso che ti rincorre fino alla macchina. Quello fatto bene è il barista."
      },
      {
        "type": "paragraph",
        "content": "Cosa non è il remarketing: non è un modo per creare domanda. Lavora su persone che, in qualche misura, ti hanno già scelto. Se il sito fa 200 visite al mese, il remarketing da solo non ti salverà, per il semplice motivo che non ha nessuno da richiamare. Per i siti piccoli c'è però un modo per aggirare il problema: ne parlo nell'articolo sul [remarketing su Meta Ads con \"Usa come suggerimento\"](/meta-ads/remarketing-meta-ads-usa-come-suggerimento/)."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Prima di tutto: segmenta per temperatura"
      },
      {
        "type": "paragraph",
        "content": "Prima di aprire qualsiasi piattaforma, faccio sempre lo stesso esercizio con il cliente: dividiamo il pubblico per \"temperatura\", cioè per quanto è vicino alla conversione."
      },
      {
        "type": "list",
        "items": [
          "Freddo-tiepido: ha letto un articolo del blog, ha visto una pagina generica, ha guardato metà di un video. Ti conosce di vista.",
          "Tiepido: ha visitato una pagina prodotto o servizio, ha visto il listino, è tornato più volte.",
          "Caldo: ha aggiunto al carrello, ha iniziato il checkout, ha aperto il modulo di contatto senza inviarlo, ha chiesto un preventivo.",
          "Clienti: ha già comprato o firmato. Qui non si fa remarketing, si fa fidelizzazione (o esclusione, vedremo)."
        ]
      },
      {
        "type": "paragraph",
        "content": "A ogni temperatura corrisponde un messaggio diverso. Al tiepido racconti perché sceglierti. Al caldo togli l'ultimo dubbio: spedizione, garanzia, recensioni, un incentivo se ha senso. Al cliente proponi il prodotto complementare, oppure lo lasci in pace."
      },
      {
        "type": "paragraph",
        "content": "E a ogni temperatura corrisponde anche una finestra temporale diversa. Chi ha abbandonato il carrello ieri è caldo. Chi lo ha abbandonato 60 giorni fa, probabilmente, ha già comprato da un'altra parte."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Remarketing su Google Ads"
      },
      {
        "type": "paragraph",
        "content": "Su Google Ads il remarketing si costruisce con i segmenti di pubblico (quelli che una volta si chiamavano \"elenchi per il remarketing\"). Li trovi in Strumenti → Libreria condivisa → Gestione segmenti di pubblico, e si alimentano dal tag Google, da GA4 collegato all'account o da liste clienti caricate (Customer Match)."
      },
      {
        "type": "image",
        "src": "/images/remarketing-google-ads-segmenti-pubblico.png",
        "alt": "Remarketing su Google Ads: menu Strumenti, Libreria condivisa → Gestione segmenti di pubblico"
      },
      {
        "type": "paragraph",
        "content": "Attenzione: se il sito usa Consent Mode (e in Europa deve), chi rifiuta i cookie non finisce nei segmenti. Su molti siti italiani questo significa perdere una fetta importante del pubblico. Non è un errore di configurazione: è il prezzo del consenso, e va messo in conto quando stimi la dimensione delle liste."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Prima di iniziare: il tuo settore può fare remarketing?"
      },
      {
        "type": "paragraph",
        "content": "Non è una domanda retorica. Google classifica alcuni settori come \"categorie di interessi sensibili\", e chi promuove quei prodotti non può usare i segmenti di pubblico creati dall'inserzionista. Questo significa niente remarketing e niente Customer Match."
      },
      {
        "type": "paragraph",
        "content": "Tra le categorie ci sono:"
      },
      {
        "type": "list",
        "items": [
          "Alcolici: vino, birra, liquori. Sì, anche la cantina che vende online il suo Cirò.",
          "Giochi e scommesse.",
          "Salute: alcune condizioni mediche e trattamenti.",
          "Altre categorie sensibili, come i contenuti politici e l'orientamento sessuale."
        ]
      },
      {
        "type": "paragraph",
        "content": "Meglio saperlo prima di preparare banner e segmenti, non dopo. Se vendi vino, su Google devi puntare su altro: campagne Shopping, Rete di ricerca senza segmenti di pubblico, e soprattutto email marketing, che resta tutto tuo."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "RLSA: il remarketing sulla Rete di ricerca"
      },
      {
        "type": "paragraph",
        "content": "È la strategia che uso di più e quella che, secondo me, è più sottovalutata. RLSA (Remarketing Lists for Search Ads, ovvero liste di remarketing applicate agli annunci di ricerca) significa usare i segmenti di pubblico dentro le campagne sulla Rete di ricerca."
      },
      {
        "type": "paragraph",
        "content": "Non mostri un banner a chi ti ha visitato: aspetti che quella persona torni a cercare su Google, e in quel momento sai già che ti conosce."
      },
      {
        "type": "paragraph",
        "content": "Hai due modalità:"
      },
      {
        "type": "list",
        "items": [
          "Osservazione: la campagna continua a mostrarsi a tutti, ma il segmento ti dà i dati separati (e, con le offerte intelligenti, diventa un segnale per l'algoritmo). È quella che uso quasi sempre come punto di partenza.",
          "Targeting: la campagna si mostra solo a chi è nel segmento. La uso per una cosa specifica: keyword troppo generiche o troppo costose per un pubblico freddo, che diventano sostenibili se a cercarle è qualcuno che è già passato dal sito."
        ]
      },
      {
        "type": "paragraph",
        "content": "Un esempio: per un'azienda di infissi, \"finestre\" è una keyword inutile da comprare a freddo. Troppo vaga, troppo costosa. Ma se la cerca qualcuno che la settimana scorsa ha visitato la pagina dei serramenti in PVC, cambia tutto."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Display, YouTube e Demand Gen"
      },
      {
        "type": "paragraph",
        "content": "Il remarketing visivo classico (i banner che ti seguono) oggi lo faccio quasi sempre con le campagne Demand Gen, che mostrano gli annunci su YouTube, Discover e Gmail, invece che con le vecchie campagne Display. L'inventario è più pulito e le creatività somigliano di più a quelle dei social."
      },
      {
        "type": "paragraph",
        "content": "Due regole che applico sempre:"
      },
      {
        "type": "list",
        "items": [
          "Limite di frequenza: non più di qualche impressione al giorno per utente. Oltre, non stai ricordando niente a nessuno: stai irritando.",
          "Creatività diverse per temperatura: chi ha visto il prodotto vede il prodotto. Chi ha abbandonato il carrello vede la garanzia, la spedizione gratuita, le recensioni."
        ]
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Remarketing dinamico"
      },
      {
        "type": "paragraph",
        "content": "Se hai un e-commerce con il feed prodotti su Merchant Center, il remarketing dinamico mostra a ogni utente esattamente i prodotti che ha visto. È lo stesso principio delle [DPA di Meta](/meta-ads/dpa-per-le-meta-ads/)."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "E Performance Max?"
      },
      {
        "type": "paragraph",
        "content": "Performance Max fa remarketing da sola, che tu lo voglia o no. I segmenti che inserisci nei \"segnali di pubblico\" non sono un recinto: sono un suggerimento. È lo stesso concetto della casella \"Usa come suggerimento\" su Meta, solo che qui non puoi toglierlo."
      },
      {
        "type": "paragraph",
        "content": "Il rischio è che PMax si prenda il merito di conversioni che sarebbero arrivate comunque: utenti che conoscevano già il brand, che sarebbero tornati da soli. Per questo, quando l'obiettivo è acquisire clienti nuovi, attivo l'obiettivo di acquisizione nuovi clienti e controllo nei report quanta parte delle conversioni arriva da chi era già nei segmenti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Le esclusioni (la parte che tutti dimenticano)"
      },
      {
        "type": "paragraph",
        "content": "Escludi sempre chi ha già convertito dalle campagne di remarketing, almeno per la durata in cui ha senso. Sembra banale. Eppure succede: il cliente che ha appena comprato una cucina continua a vedere per settimane gli annunci della stessa cucina."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Remarketing su Meta Ads"
      },
      {
        "type": "paragraph",
        "content": "Su Meta il remarketing si fa con i pubblici personalizzati, che crei da Gestione inserzioni → Gruppi di pubblico → Crea pubblico → Pubblico personalizzato. Le fonti che uso di più:"
      },
      {
        "type": "image",
        "src": "/images/remarketing-meta-gruppi-di-pubblico.png",
        "alt": "Remarketing su Meta Ads: Gestione inserzioni, menu laterale con la voce Gruppi di pubblico"
      },
      {
        "type": "list",
        "items": [
          "Sito web: visitatori di pagine specifiche, eventi come AddToCart o InitiateCheckout, con finestre temporali da 1 a 180 giorni.",
          "Video: persone che hanno visto almeno il 25%, 50%, 75% o 95% di un video.",
          "Instagram e Pagina Facebook: chi ha interagito, salvato un post, scritto in DM, visitato il profilo.",
          "Moduli per acquisizione contatti: chi ha aperto il modulo ma non lo ha inviato. Questo è oro, e quasi nessuno lo usa.",
          "Lista clienti: email e telefoni caricati, ovviamente con il consenso."
        ]
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Il remarketing video per chi ha pochi visitatori"
      },
      {
        "type": "paragraph",
        "content": "Per le attività locali, quelle con un sito da poche centinaia di visite al mese, il pubblico \"visitatori del sito\" è troppo piccolo per funzionare. Qui uso il video come imbuto: una campagna a basso costo di visualizzazioni video, poi remarketing su chi ha guardato almeno il 50%."
      },
      {
        "type": "paragraph",
        "content": "Costruisci il pubblico caldo che il sito non ti dà. Una visualizzazione costa pochi centesimi, una visita al sito molto di più."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Pubblici come suggerimento, non come recinto"
      },
      {
        "type": "paragraph",
        "content": "Qui ti rimando all'[articolo dedicato](/meta-ads/remarketing-meta-ads-usa-come-suggerimento/), perché è un tema che merita spazio. In breve: con le campagne Advantage+ i pubblici personalizzati possono essere usati come suggerimento per l'algoritmo invece che come limite rigido. Su un sito piccolo, è spesso l'unico modo per far funzionare il remarketing."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Catalogo e inserzioni dinamiche"
      },
      {
        "type": "paragraph",
        "content": "Per gli e-commerce, il remarketing dinamico su Meta passa dal catalogo prodotti: chi ha visto un prodotto rivede quel prodotto, chi lo ha messo nel carrello rivede il carrello. Ne ho parlato nell'[articolo sulle DPA](/meta-ads/dpa-per-le-meta-ads/)."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quanto deve pesare il remarketing sul budget?"
      },
      {
        "type": "paragraph",
        "content": "Dipende. La domanda che mi faccio è un'altra: quanti utenti ho nel pubblico? Se il pubblico è di 2.000 persone e ci metto 50 euro al giorno, in una settimana le avrò raggiunte tutte venti volte. Controlla sempre la frequenza nel report: quando sale sopra certe soglie e il costo per risultato peggiora, il pubblico è esaurito."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Remarketing con l'email marketing"
      },
      {
        "type": "paragraph",
        "content": "L'email è il canale di remarketing che costa meno e che, nella mia esperienza, rende di più. Con un limite: funziona solo su chi ti ha dato il suo indirizzo. Per questo ogni strategia di remarketing seria parte dalla raccolta dei contatti (iscrizione alla newsletter, lead magnet, account al checkout)."
      },
      {
        "type": "paragraph",
        "content": "Le sequenze automatiche che imposto più spesso (con Brevo, Mailchimp o Klaviyo, dipende dal cliente):"
      },
      {
        "type": "list",
        "items": [
          "Carrello abbandonato: la prima email entro poche ore, la seconda dopo un giorno, la terza (eventualmente con un incentivo) dopo due o tre giorni. Non di più.",
          "Navigazione abbandonata: l'utente iscritto ha visto un prodotto più volte senza aggiungerlo al carrello. Gli ricordi il prodotto, magari con un'alternativa.",
          "Preventivo senza risposta: per chi lavora a lead (infissi, impianti, servizi) è l'equivalente del carrello abbandonato. Una sequenza che risponde ai dubbi tipici: tempi, garanzie, pagamenti, lavori già fatti.",
          "Post-acquisto: istruzioni, richiesta di recensione, poi il prodotto complementare.",
          "Riattivazione (win-back): clienti che non comprano da mesi. Prima un contenuto utile, poi un'offerta. Se non aprono nulla, li togli dalla lista: stanno solo peggiorando la deliverability (ovvero la capacità delle tue email di arrivare in posta in arrivo e non nello spam)."
        ]
      },
      {
        "type": "paragraph",
        "content": "Su Brevo, per esempio, il modello \"Carrello abbandonato\" parte già impostato: l'evento \"Carrello aggiornato\" avvia l'automazione, Brevo attende 2 ore e invia la prima email. È una buona base, ma è solo la prima email della sequenza: le altre (dopo un giorno, dopo due o tre) vanno aggiunte a mano."
      },
      {
        "type": "image",
        "src": "/images/remarketing-brevo-carrello-abbandonato.png",
        "alt": "Remarketing via email su Brevo: automazione Carrello abbandonato (Carrello aggiornato, Attendi 2 ore, Invia un'email, Uscita)"
      },
      {
        "type": "paragraph",
        "content": "Attenzione: in Italia l'email marketing richiede il consenso esplicito. L'unica eccezione è il cosiddetto \"soft spam\" (art. 130, comma 4, del Codice Privacy): puoi scrivere ai tuoi clienti per prodotti analoghi a quelli già acquistati, se gli hai dato la possibilità di opporsi. Per tutto il resto serve la spunta, e non preselezionata."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come far lavorare insieme i tre canali"
      },
      {
        "type": "paragraph",
        "content": "Il remarketing dà il meglio quando i canali si parlano. Ecco come li faccio collaborare:"
      },
      {
        "type": "list",
        "items": [
          "La lista email diventa un pubblico: carico gli iscritti (con il consenso, e specificandolo nell'informativa) su Google Customer Match e sui pubblici personalizzati di Meta. Così posso escluderli dalle campagne di acquisizione, oppure mostrare loro un messaggio diverso.",
          "Chi converte esce ovunque: l'acquisto o il contatto chiude la sequenza email e lo esclude dai pubblici di remarketing su Google e Meta. Il barista non ti ripropone il caffè che hai appena bevuto.",
          "Un messaggio, tre canali: se l'email di carrello abbandonato parla di spedizione gratuita, l'annuncio di remarketing su Meta dice la stessa cosa. Coerenza, non ripetizione."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Il remarketing funziona davvero? Come misurarlo"
      },
      {
        "type": "paragraph",
        "content": "Qui serve un po' di onestà. Il remarketing ha quasi sempre ottimi numeri in piattaforma: costi per conversione bassi, ROAS alti. Il problema è che una parte di quelle conversioni sarebbe arrivata comunque. Chi aveva il carrello pieno spesso torna da solo."
      },
      {
        "type": "paragraph",
        "content": "Come lo verifico:"
      },
      {
        "type": "list",
        "items": [
          "Confronto il costo per conversione del remarketing con il costo complessivo (non solo quello della campagna). Se il remarketing \"va benissimo\" ma le vendite totali non si muovono, qualcosa non torna.",
          "Quando il budget lo permette, uso gli esperimenti: Conversion Lift su Meta, o un gruppo di controllo escluso dalle campagne. È l'unico modo per sapere quante conversioni sono davvero incrementali.",
          "Guardo i percorsi di conversione in GA4 (Pubblicità → Percorsi di conversione) per capire se il remarketing chiude vendite iniziate altrove o se si limita a prendersi il merito."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Gli errori che vedo più spesso"
      },
      {
        "type": "list",
        "items": [
          "Un solo pubblico \"tutti i visitatori a 180 giorni\", con un solo annuncio.",
          "Nessuna esclusione dei clienti già acquisiti.",
          "Nessun limite di frequenza.",
          "Lo stesso messaggio a chi ha letto un articolo del blog e a chi ha abbandonato il checkout.",
          "Liste email comprate o senza consenso caricate sulle piattaforme pubblicitarie.",
          "Giudicare il remarketing solo dal ROAS in piattaforma."
        ]
      },
      {
        "type": "paragraph",
        "content": "Il remarketing non serve a ricordare a tutti che esisti. Serve a ricordare alla persona giusta la cosa giusta, come il barista che ti vede entrare e ha già la tazzina sul bancone."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti sul remarketing"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Che differenza c'è tra remarketing e retargeting?"
      },
      {
        "type": "paragraph",
        "content": "Nella pratica nessuna: i due termini si usano come sinonimi. Indicano la possibilità di mostrare un messaggio a chi ha già avuto un contatto con te, per esempio visitando il sito, guardando un video o lasciando la propria email."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Tutti i settori possono fare remarketing su Google Ads?"
      },
      {
        "type": "paragraph",
        "content": "No. Google considera alcuni settori \"categorie di interessi sensibili\", come alcolici, giochi e scommesse e alcune condizioni di salute. Chi promuove quei prodotti non può usare i segmenti di pubblico creati dall'inserzionista, quindi niente remarketing e niente Customer Match."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cos'è il remarketing RLSA?"
      },
      {
        "type": "paragraph",
        "content": "RLSA (Remarketing Lists for Search Ads) significa usare i segmenti di pubblico nelle campagne sulla Rete di ricerca. Invece di mostrare un banner a chi ti ha visitato, aspetti che quella persona torni a cercare su Google, sapendo già che ti conosce."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Quanto deve durare una sequenza email di carrello abbandonato?"
      },
      {
        "type": "paragraph",
        "content": "Di solito tre email: la prima entro poche ore, la seconda dopo un giorno, la terza (eventualmente con un incentivo) dopo due o tre giorni. Non di più."
      }
    ]
  },
  {
    "slug": "aeo-geo-differenza",
    "title": "AEO e GEO: che differenza c'è (e cosa cambia davvero per la SEO)",
    "category": "seo",
    "subcategory": "copywriting",
    "image": "/images/aeo-geo-differenza-featured.png",
    "imageAiGenerated": true,
    "date": "2026-10-28",
    "excerpt": "Ti hanno detto che la SEO è morta e che adesso serve la GEO? Non è così. È la stessa SEO, con un lettore in più. Vediamo quale.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Negli ultimi mesi ho ricevuto più messaggi con le sigle AEO e GEO che con la parola \"SEO\". Di solito arrivano insieme a un'offerta: \"La SEO è morta, adesso serve la GEO. Ti facciamo un audit per comparire su ChatGPT\". Qualcuno mi ha chiesto se doveva rifare il sito da capo."
      },
      {
        "type": "paragraph",
        "content": "No. O meglio: qualcosa è cambiato davvero, ma non nel modo in cui te lo raccontano. AEO e GEO non sono due discipline nuove che mandano in pensione la SEO. Sono due modi di guardare lo stesso lavoro, con un lettore in più da accontentare: l'intelligenza artificiale che legge il tuo sito al posto della persona e poi le riassume quello che ha capito."
      },
      {
        "type": "paragraph",
        "content": "Vediamo cosa significano le due sigle, qual è la differenza tra AEO e GEO e cosa ha senso fare in pratica (e cosa invece no)."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cos'è l'AEO (Answer Engine Optimization)?"
      },
      {
        "type": "paragraph",
        "content": "AEO sta per Answer Engine Optimization, cioè ottimizzazione per i motori di risposta. Il termine circola dalla fine degli anni Dieci, quando Google ha iniziato a rispondere direttamente nella pagina dei risultati invece di limitarsi a elencare dieci link blu."
      },
      {
        "type": "paragraph",
        "content": "Pensa ai featured snippet (il riquadro in cima ai risultati che riporta un paragrafo, un elenco o una tabella presi da un sito), al box \"Le persone hanno chiesto anche\", alle risposte di Google Assistant e Alexa quando chiedi a voce \"a che ora chiude la farmacia\". In tutti questi casi il motore sceglie una risposta sola e te la mette davanti."
      },
      {
        "type": "paragraph",
        "content": "L'obiettivo dell'AEO è essere quella risposta. Non uno dei risultati: il risultato. Per riuscirci devi capire qual è la domanda esatta che l'utente fa e rispondere in modo diretto, breve e completo, in un punto della pagina che il motore riesca a isolare senza fatica."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cos'è la GEO (Generative Engine Optimization)?"
      },
      {
        "type": "paragraph",
        "content": "GEO sta per Generative Engine Optimization. Il termine nasce da un paper accademico di ricercatori di Princeton e dell'IIT di Delhi, presentato alla conferenza KDD nel 2024, che studiava come aumentare la visibilità di un contenuto nelle risposte generate dall'IA."
      },
      {
        "type": "paragraph",
        "content": "Qui il motore non sceglie una risposta tra quelle che trova: la scrive. AI Overviews e AI Mode di Google (arrivati in Italia rispettivamente a marzo e ottobre 2025), ChatGPT con la ricerca attiva, Perplexity, Copilot di Microsoft. Fanno tutti la stessa cosa: leggono più pagine, ne ricavano un testo nuovo e, quando va bene, citano le fonti con un link."
      },
      {
        "type": "paragraph",
        "content": "L'obiettivo della GEO quindi non è essere \"la\" risposta, ma essere una delle fonti da cui la risposta viene costruita. E possibilmente essere citato, perché una fonte usata ma non citata, per te, vale quanto una fonte ignorata."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "AEO e GEO: qual è la differenza in pratica?"
      },
      {
        "type": "paragraph",
        "content": "Per spiegarlo ai clienti uso un'immagine che conosco bene, visto che da anni lavoro anche per una testata locale: il giornalista."
      },
      {
        "type": "paragraph",
        "content": "Immagina un cronista che deve scrivere un pezzo su un fatto accaduto a Cosenza. Fa qualche telefonata, raccoglie dichiarazioni, legge i comunicati."
      },
      {
        "type": "list",
        "items": [
          "AEO: è la frase che il giornalista riporta tra virgolette nel titolo. Una sola, secca, presa così com'è. Se l'hai detta tu, hai vinto. Se l'ha detta un altro, sei fuori.",
          "GEO: è il giornalista che mette insieme cinque fonti, le rielabora con parole sue e scrive l'articolo. Tu speri di essere tra quelle cinque e, soprattutto, di essere nominato (\"come spiega il consulente…\"), non solo usato."
        ]
      },
      {
        "type": "paragraph",
        "content": "Ecco la differenza, punto per punto:"
      },
      {
        "type": "list",
        "items": [
          "Cosa cerchi di ottenere: con l'AEO vuoi essere estratto, con la GEO vuoi essere citato.",
          "Chi decide: per l'AEO un motore di ricerca che sceglie un frammento della tua pagina, per la GEO un modello linguistico che riscrive il contenuto mescolandolo con altri.",
          "Che tipo di domande: l'AEO lavora bene su domande secche (\"quanto costa\", \"cosa significa\", \"come si fa\"), la GEO su domande lunghe e complesse, del tipo che si fa a una persona (\"qual è il miglior gestionale per un piccolo ristorante che fa anche asporto?\").",
          "Come lo misuri: l'AEO lo vedi abbastanza bene in Search Console, la GEO molto meno. Ci torno più avanti."
        ]
      },
      {
        "type": "paragraph",
        "content": "Il punto che di solito sfugge: le due cose si sovrappongono per buona parte. Un contenuto chiaro, ben strutturato, che risponde subito alla domanda e porta informazioni vere funziona per il featured snippet, per AI Overviews e per ChatGPT. Non devi scrivere tre versioni della stessa pagina."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa dice Google su AI Overviews e AI Mode?"
      },
      {
        "type": "paragraph",
        "content": "Qui conviene leggere la fonte invece dei post su LinkedIn. Nella documentazione ufficiale di Google Search Central, alla pagina dedicata alle funzionalità IA, Google dice in sostanza tre cose:"
      },
      {
        "type": "list",
        "items": [
          "Per comparire in AI Overviews e AI Mode non ci sono requisiti aggiuntivi né ottimizzazioni speciali: la pagina deve essere indicizzata e idonea a comparire nei risultati con uno snippet.",
          "Non serve nessun dato strutturato schema.org particolare.",
          "Valgono le stesse buone pratiche SEO di sempre: lasciare scansionare le pagine, curare i link interni, tenere i contenuti importanti in forma testuale."
        ]
      },
      {
        "type": "paragraph",
        "content": "Insomma, per Google la GEO sulle sue funzionalità IA è SEO. Puoi crederci o no (io ci credo a metà, come a tutto quello che Google dice di sé stesso), ma è la posizione ufficiale."
      },
      {
        "type": "paragraph",
        "content": "C'è poi un dettaglio che riguarda proprio l'AEO \"classica\": dal 7 maggio 2026 Google non mostra più i rich result FAQ, cioè le domande e risposte espandibili sotto il risultato. Per anni sono stati il trucco preferito per occupare spazio in SERP. Il markup FAQPage resta valido e non fa danni se lo lasci, ma non ti porta più quel tipo di visibilità."
      },
      {
        "type": "paragraph",
        "content": "Un'altra cosa che Google spiega è il query fan-out: quando fai una domanda ad AI Mode o quando si genera un AI Overview, il sistema lancia in automatico diverse ricerche correlate su sottotemi della domanda, e mette insieme i risultati. Tradotto: la tua pagina può essere citata anche per una query che non hai mai pensato di presidiare, perché risponde bene a un pezzo della domanda."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa fare per l'AEO"
      },
      {
        "type": "paragraph",
        "content": "Se l'obiettivo è farti scegliere come risposta diretta, il lavoro è soprattutto di scrittura e struttura:"
      },
      {
        "type": "list",
        "items": [
          "Parti dalle domande vere. Le trovi in Search Console, filtrando le query che contengono \"come\", \"cosa\", \"quanto\", \"perché\" ([qui spiego come fare keyword research con Search Console](/seo/keyword-research-google-search-console/)), nel box \"Le persone hanno chiesto anche\" e nelle domande che ti fanno i clienti al telefono.",
          "Usa la domanda come titolo della sezione (H2 o H3) e rispondi subito nella prima frase. Non dopo tre righe di premessa: subito. Poi approfondisci.",
          "Scrivi paragrafi che stanno in piedi da soli. Se qualcuno copiasse solo quel paragrafo, senza il resto della pagina, si capirebbe lo stesso? Se la risposta è no, riscrivilo.",
          "Usa elenchi e tabelle quando la risposta è davvero un elenco o un confronto. Non trasformare tutto in elenco puntato per principio.",
          "I dati strutturati vanno bene, ma devono descrivere quello che c'è scritto nella pagina. Il markup Product con prezzo e disponibilità, per esempio, ha ancora molto senso per un e-commerce ([ne ho parlato qui](/seo/anteprima-prodotti-in-pagine-google/)). Inventare FAQ solo per il markup, invece, non serve più."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa fare per la GEO"
      },
      {
        "type": "paragraph",
        "content": "Qui ci sono un paio di aspetti tecnici in più, e un aspetto editoriale che secondo me conta più di tutti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Fai entrare i crawler giusti"
      },
      {
        "type": "paragraph",
        "content": "Se un sistema di IA non può leggere il tuo sito, non può citarti. Sembra ovvio, eppure molti siti bloccano tutto nel robots.txt \"per non farsi rubare i contenuti\" senza sapere cosa stanno bloccando. Ogni piattaforma ha più crawler, con scopi diversi:"
      },
      {
        "type": "list",
        "items": [
          "OpenAI: OAI-SearchBot è il crawler che decide se il tuo sito può comparire nelle risposte di ChatGPT con la ricerca; GPTBot invece raccoglie contenuti per addestrare i modelli. Sono indipendenti: puoi lasciare entrare il primo e bloccare il secondo.",
          "Perplexity: PerplexityBot serve a far comparire il sito nei risultati di Perplexity e, secondo la loro documentazione, non viene usato per addestrare modelli.",
          "Google: AI Overviews e AI Mode usano il normale Googlebot. Il token Google-Extended riguarda l'uso dei contenuti per l'addestramento e il grounding di altri sistemi IA di Google, non la presenza nella ricerca."
        ]
      },
      {
        "type": "paragraph",
        "content": "Attenzione: prima di toccare il robots.txt fai una copia di quello attuale. Una riga sbagliata può bloccare anche Googlebot, e lì il problema non è più la GEO."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Non dimenticare Bing"
      },
      {
        "type": "paragraph",
        "content": "Molti sistemi di IA si appoggiano, almeno in parte, a indici di ricerca esistenti. Bing alimenta Copilot e in Bing Webmaster Tools trovi un report che mostra quante volte le tue pagine vengono citate nelle risposte IA di Microsoft. Se non hai mai verificato il sito su Bing Webmaster Tools, è il momento: sono dieci minuti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Dai all'IA un motivo per citarti"
      },
      {
        "type": "paragraph",
        "content": "Questo è il punto editoriale. Un modello linguistico che deve scrivere una risposta su \"come scegliere un frantoio\" ha già letto migliaia di pagine generiche sull'argomento. Se la tua pagina dice le stesse cose con parole diverse, non ha nessun motivo per citare proprio te."
      },
      {
        "type": "paragraph",
        "content": "Ha un motivo, invece, se trova qualcosa che altrove non c'è:"
      },
      {
        "type": "list",
        "items": [
          "Dati tuoi: numeri da casi reali, prezzi aggiornati, risultati di un test che hai fatto.",
          "Fonti dichiarate: quando citi una statistica, scrivi da dove viene. Il paper sulla GEO di cui parlavo prima ha misurato proprio questo: aggiungere citazioni, statistiche e virgolettati di fonti autorevoli aumentava la visibilità nelle risposte generate fino al 40%. L'effetto cambiava molto da un settore all'altro, quindi prendilo come una direzione, non come una promessa.",
          "Un'identità chiara: chi scrive, che esperienza ha, dove lavora. Le IA, come i giornalisti, si fidano di più di chi ha nome e cognome.",
          "Esperienza diretta: \"mi è capitato con un cliente…\" è una frase che nessun riassunto automatico può produrre da solo."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "content": "E il file llms.txt, serve?"
      },
      {
        "type": "paragraph",
        "content": "Il file llms.txt è una proposta di Jeremy Howard del settembre 2024: un file di testo in formato Markdown, da mettere nella root del sito, che riassume chi sei e dove trovare i contenuti principali, pensato per essere letto facilmente dai modelli linguistici. Un po' come una sitemap, ma scritta per un'IA invece che per un crawler."
      },
      {
        "type": "paragraph",
        "content": "Lo dico subito, così non ci sono equivoci: perseo.biz ce l'ha. Lo trovi a [perseo.biz/llms.txt](/llms.txt) e si aggiorna da solo ogni volta che pubblico un articolo. Mi è costato poco e male non fa."
      },
      {
        "type": "paragraph",
        "content": "Però devo essere onesto: Google ha detto più volte di non usarlo. John Mueller lo ha definito \"speculativo\" e Gary Illyes ha confermato che Google non lo supporta e non ha in programma di farlo. Al momento nessuna delle grandi piattaforme ha dichiarato ufficialmente di usarlo per decidere chi citare."
      },
      {
        "type": "paragraph",
        "content": "In sintesi: se il tuo sito è costruito in modo che generarlo costi poco, fallo. Se qualcuno te lo vende come la chiave per comparire su ChatGPT, cambia fornitore."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come misuri se l'IA ti cita?"
      },
      {
        "type": "paragraph",
        "content": "Qui arriva la parte meno divertente: la misurazione della GEO, oggi, è ancora approssimativa."
      },
      {
        "type": "list",
        "items": [
          "Search Console: i clic e le impressioni da AI Overviews e AI Mode sono inclusi nel report \"Rendimento\", sotto il tipo di ricerca \"Web\", insieme a tutto il resto. Non c'è un filtro dedicato, quindi non puoi isolarli.",
          "Bing Webmaster Tools: il report sulle prestazioni IA mostra le citazioni nelle risposte di Copilot e di Bing, pagina per pagina. Non dice quanti clic hai ricevuto, ma almeno ti dice se e dove vieni citato.",
          "GA4: in Report → Acquisizione → Acquisizione traffico puoi cercare le sorgenti chatgpt.com, perplexity.ai, copilot.microsoft.com e simili. Non è tutto il traffico che arriva dalle IA (una parte arriva senza referrer e finisce nel diretto), ma è un buon termometro.",
          "Prove manuali: fai a ChatGPT, Perplexity e AI Mode le domande che ti farebbe un cliente e guarda chi viene citato. Non è statistica, ma ti dice molto sui concorrenti."
        ]
      },
      {
        "type": "paragraph",
        "content": "E poi c'è il dato che fa più male. Uno studio del Pew Research Center su utenti americani ha rilevato che, quando nella pagina compare un riassunto IA, le persone cliccano su un risultato nell'8% delle visite; senza riassunto, nel 15%. Quasi la metà. Ed è il motivo per cui essere citati nel riassunto non è più un \"di più\": per molte query è l'unico modo per essere visti."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti su AEO e GEO"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "AEO e GEO sostituiscono la SEO?"
      },
      {
        "type": "paragraph",
        "content": "No. Sono due modi di applicare la SEO a motori che rispondono invece di elencare link. Le basi restano le stesse: una pagina che non viene scansionata e indicizzata non può essere né estratta come risposta né citata da un'IA."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Servono dati strutturati particolari per comparire negli AI Overviews?"
      },
      {
        "type": "paragraph",
        "content": "Secondo la documentazione di Google, no: non esiste un markup schema.org specifico per AI Overviews e AI Mode. Basta che la pagina sia indicizzata e idonea a comparire con uno snippet. I dati strutturati restano utili per descrivere bene il contenuto, a patto che corrispondano al testo visibile."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Se blocco GPTBot sparisco da ChatGPT?"
      },
      {
        "type": "paragraph",
        "content": "No. GPTBot raccoglie contenuti per l'addestramento dei modelli, mentre la presenza nelle risposte di ChatGPT con la ricerca dipende da OAI-SearchBot. Sono due crawler indipendenti: puoi bloccare il primo e lasciare entrare il secondo."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Come faccio a sapere se ChatGPT o Perplexity citano il mio sito?"
      },
      {
        "type": "paragraph",
        "content": "Il modo più semplice è guardare in GA4 il traffico con sorgente chatgpt.com o perplexity.ai. Per Copilot c'è il report sulle prestazioni IA di Bing Webmaster Tools. E poi le prove a mano: fai le domande dei tuoi clienti e guarda chi viene citato."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "La SEO non è morta, ha solo un lettore in più"
      },
      {
        "type": "paragraph",
        "content": "Torniamo al nostro giornalista. Il cronista bravo non cita chi urla di più o chi gli manda dieci comunicati al giorno. Cita chi gli dà un'informazione che non trova altrove, detta in modo chiaro, da qualcuno di cui si può fidare."
      },
      {
        "type": "paragraph",
        "content": "L'AEO ti chiede di essere la frase giusta tra virgolette. La GEO ti chiede di essere la fonte che vale la pena nominare. In tutti e due i casi, il lavoro parte dallo stesso punto: scrivere contenuti che rispondono davvero a una domanda, con qualcosa di tuo dentro. Se lo fai bene, il giornalista ti chiama. Che sia una persona o un algoritmo."
      }
    ]
  },
  {
    "slug": "noindex-nascosto-sito-non-indicizzato",
    "title": "Noindex nascosto: perché il sito sparisce da Google e dove cercare il colpevole",
    "category": "seo",
    "subcategory": "technical-seo",
    "image": "/images/noindex-nascosto-featured.jpg",
    "date": "2026-11-12",
    "excerpt": "Il tuo sito sparisce da Google a intervalli regolari e nessuno sa spiegarti perché? Non è sfortuna. A volte è scritto nel codice. Vediamo dove guardare.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Qualche tempo fa un collega SEO ha raccontato su Facebook una storia che vale più di un corso intero sull'indicizzazione. Un imprenditore gli chiede di dare un'occhiata al suo sito perché, parole sue, \"ogni tre mesi Google mi banna dai risultati e devo pagare migliaia di euro all'anno al SEO che mi segue per farlo sistemare\"."
      },
      {
        "type": "paragraph",
        "content": "Google non banna nessuno ogni tre mesi con la regolarità di una bolletta. E infatti il problema non era Google. Era questa riga, nel template del sito:"
      },
      {
        "type": "code",
        "language": "php",
        "content": "<meta name=\"robots\" content=\"<?php if ($cry != '') { echo 'noindex,nofollow'; } else { echo 'index,follow'; } ?>\"/>"
      },
      {
        "type": "paragraph",
        "content": "Un noindex nascosto, con l'interruttore in mano a chi gestiva il sito."
      },
      {
        "type": "paragraph",
        "content": "Ti dico subito una cosa: storie come questa sono rare, e la stragrande maggioranza dei professionisti lavora onestamente. Ma il caso è perfetto per capire una cosa che riguarda tutti: un sito può dire a Google \"non indicizzarmi\" in tanti modi diversi, e alcuni non li vedi nemmeno aprendo il codice della pagina."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa fa esattamente quella riga di codice?"
      },
      {
        "type": "paragraph",
        "content": "Traduciamola in italiano, una parola alla volta."
      },
      {
        "type": "list",
        "items": [
          "<meta name=\"robots\" content=\"...\">: è il meta tag robots, l'istruzione che il sito dà ai motori di ricerca. \"index,follow\" vuol dire \"indicizzami e segui i miei link\". \"noindex,nofollow\" vuol dire esattamente il contrario.",
          "$cry: è una variabile PHP (una specie di scatola in cui il programma tiene un valore). Il suo valore veniva assegnato in un altro file, abbastanza imboscato.",
          "if ($cry != ''): \"se nella scatola c'è qualcosa\".",
          "Il resto: se la scatola è piena, il sito scrive \"noindex,nofollow\". Se è vuota, scrive \"index,follow\"."
        ]
      },
      {
        "type": "paragraph",
        "content": "In buona sostanza: basta scrivere un valore qualsiasi in un file che il proprietario non aprirà mai, e tutto il sito chiede a Google di essere tolto dai risultati. Google obbedisce (il noindex è una delle poche direttive che rispetta sempre), le pagine escono dall'indice nel giro di qualche giorno o settimana, il traffico crolla. Il cliente chiama in preda al panico, il \"tecnico\" svuota la scatola, il sito torna su. Fattura. Tre mesi dopo, si ricomincia."
      },
      {
        "type": "paragraph",
        "content": "È il meccanico che ogni volta che porti la macchina al tagliando ti allenta un bullone, così fra tre mesi torni da lui. Con la differenza che la macchina almeno fa rumore. Un noindex no: è silenzioso, e te ne accorgi solo quando il telefono smette di squillare."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Il SEO deve saper programmare?"
      },
      {
        "type": "paragraph",
        "content": "Il post del collega partiva proprio da qui: la vecchia discussione \"un SEO deve saper programmare sì o no\"."
      },
      {
        "type": "paragraph",
        "content": "Secondo me la risposta onesta è: non deve saper scrivere un gestionale, ma deve saper leggere il codice. Quanto basta per aprire un template, riconoscere un if, capire che una variabile cambia il comportamento della pagina e chiedersi \"e questa da dove arriva?\". Non serve un ingegnere. Serve qualcuno che non si fermi alla superficie."
      },
      {
        "type": "paragraph",
        "content": "E qui arriviamo al punto pratico: dove si può nascondere un noindex, e come lo trovi."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Dove si nasconde un noindex? I sette posti da controllare"
      },
      {
        "type": "paragraph",
        "content": "Quando il sito non è indicizzato, o perde pagine dall'indice senza un motivo apparente, queste sono le zone da ispezionare. Le metto in ordine di frequenza: dalle sviste più banali ai trucchi più cattivi."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "1. Il meta tag robots nel codice della pagina"
      },
      {
        "type": "paragraph",
        "content": "Il caso classico. Apri la pagina, tasto destro → \"Visualizza sorgente pagina\" (oppure Ctrl+U, Cmd+Option+U su Mac) e cerca \"robots\" con Ctrl+F."
      },
      {
        "type": "paragraph",
        "content": "Se trovi noindex, hai già il colpevole. Se non lo trovi, non hai ancora finito: è solo il primo posto."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "2. L'impostazione di WordPress dimenticata accesa"
      },
      {
        "type": "paragraph",
        "content": "In WordPress c'è una casella che fa più danni di tanti hacker: Impostazioni → Lettura → \"Scoraggia i motori di ricerca dall'effettuare l'indicizzazione di questo sito\". Si spunta durante lo sviluppo, per non far finire il sito in costruzione su Google. Poi il sito va online e nessuno si ricorda di toglierla."
      },
      {
        "type": "image",
        "src": "/images/noindex-wordpress-scoraggia-motori-ricerca.png",
        "alt": "Noindex su tutto il sito: la casella Scoraggia i motori di ricerca dall'effettuare l'indicizzazione in Impostazioni → Lettura di WordPress"
      },
      {
        "type": "paragraph",
        "content": "Il risultato è un noindex su tutto il sito. Nessuna malizia, solo distrazione. Ma l'effetto è identico a quello della variabile $cry."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "3. Le impostazioni del plugin SEO"
      },
      {
        "type": "paragraph",
        "content": "Yoast, Rank Math e compagnia permettono di mettere in noindex intere tipologie di contenuto: articoli, pagine, categorie, tag, prodotti. Mettere in noindex i tag o gli archivi per autore è spesso una scelta sensata. Mettere in noindex \"Pagine\" o \"Prodotti\" per sbaglio, molto meno."
      },
      {
        "type": "paragraph",
        "content": "Controlla le impostazioni generali del plugin, ma anche la singola pagina: nel box SEO sotto l'editor c'è quasi sempre una voce tipo \"Consenti ai motori di ricerca di mostrare questa pagina nei risultati?\"."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "4. L'header HTTP X-Robots-Tag"
      },
      {
        "type": "paragraph",
        "content": "Qui le cose si fanno interessanti. Il noindex non deve per forza stare nell'HTML: il server può mandarlo come header HTTP (le informazioni che il server spedisce al browser prima della pagina vera e propria, e che non vedi nel sorgente). Si chiama X-Robots-Tag e Google lo rispetta esattamente come il meta tag."
      },
      {
        "type": "paragraph",
        "content": "Può essere impostato dal file .htaccess con una riga del genere:"
      },
      {
        "type": "code",
        "language": "apache",
        "content": "Header set X-Robots-Tag \"noindex, nofollow\""
      },
      {
        "type": "paragraph",
        "content": "Se vuoi capire meglio come funziona quel file, trovi tutto nella [guida pratica all'.htaccess](/seo/guida-pratica-all-htaccess-redirect-cache-e-seo-tecnica/)."
      },
      {
        "type": "paragraph",
        "content": "Come lo vedi? Dagli strumenti per sviluppatori del browser: F12 → scheda \"Network\" (o \"Rete\"), ricarica la pagina, clicca sulla prima richiesta e guarda le intestazioni di risposta. Oppure, se non hai paura del terminale:"
      },
      {
        "type": "code",
        "language": "bash",
        "content": "curl -I https://www.tuosito.it/"
      },
      {
        "type": "paragraph",
        "content": "Se tra le righe che escono c'è x-robots-tag: noindex, hai trovato il problema. E puoi guardare il sorgente della pagina per tutta la vita senza vederlo."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "5. Il robots.txt (che fa il contrario di quello che pensi)"
      },
      {
        "type": "paragraph",
        "content": "Il robots.txt è il file che dice ai motori di ricerca quali parti del sito non devono scansionare. Un Disallow: / blocca la scansione di tutto il sito, ed è un errore che si vede spesso dopo il passaggio da un sito di prova a quello definitivo."
      },
      {
        "type": "paragraph",
        "content": "Attenzione però a un dettaglio che confonde anche chi lavora nel settore: il robots.txt blocca la scansione, non l'indicizzazione. Se una pagina è bloccata dal robots.txt, Google non la legge. E se non la legge, non vede nemmeno il noindex che c'è dentro."
      },
      {
        "type": "paragraph",
        "content": "Risultato paradossale: chi vuole togliere una pagina da Google mette sia il noindex sia il Disallow nel robots.txt, e la pagina resta nei risultati, magari senza descrizione. In Search Console la trovi come \"Indicizzata, ma bloccata da robots.txt\". Se vuoi che Google veda il noindex, deve poter scansionare la pagina."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "6. Il canonical che punta altrove"
      },
      {
        "type": "paragraph",
        "content": "Non è un noindex, ma ci va vicino. Il tag canonical dice a Google \"la versione originale di questa pagina è quest'altra\". Se tutte le pagine del sito hanno un canonical che punta alla home, o a un dominio diverso (succede dopo migrazioni fatte male o con temi copiati da un altro sito), Google tende a indicizzare l'altra versione e a ignorare la tua."
      },
      {
        "type": "paragraph",
        "content": "Lo trovi nel sorgente cercando rel=\"canonical\". Deve puntare alla pagina stessa, o a una sua versione davvero equivalente."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "7. Il noindex condizionale: quello che il tuo browser non vedrà mai"
      },
      {
        "type": "paragraph",
        "content": "Ed eccoci al livello del collega con la variabile $cry. Il noindex compare solo a certe condizioni:"
      },
      {
        "type": "list",
        "items": [
          "Una variabile impostata in un file nascosto, come nel caso raccontato.",
          "Una data: dopo un certo giorno, o in certi mesi.",
          "Lo user agent (il \"nome\" con cui un programma si presenta al server): il sito mostra la pagina normale a te e il noindex solo a Googlebot. Tu controlli il sorgente e trovi \"index,follow\". Google trova l'opposto.",
          "Un JavaScript che aggiunge il meta tag dopo il caricamento della pagina. Nel sorgente (Ctrl+U) non c'è, ma Google la pagina la renderizza (cioè la \"esegue\" come un browser) e lo vede."
        ]
      },
      {
        "type": "paragraph",
        "content": "Quest'ultimo gruppo è il più subdolo, perché tutti i controlli fatti \"da utente\" danno esito negativo. E il proprietario si sente dire: \"il codice è pulito, è Google che ce l'ha con noi\"."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come verifichi cosa vede davvero Google?"
      },
      {
        "type": "paragraph",
        "content": "C'è un solo testimone affidabile: Google stesso. Lo interroghi da Search Console."
      },
      {
        "type": "image",
        "src": "/images/noindex-search-console-controllo-url.png",
        "alt": "Controllare il noindex di una pagina con la barra Controlla qualsiasi URL di Google Search Console"
      },
      {
        "type": "list",
        "items": [
          "Apri Search Console e incolla l'indirizzo della pagina nella barra in alto, quella con scritto \"Controlla qualsiasi URL in…\".",
          "Clicca su \"Testa URL live\". Google scarica la pagina in quel momento, come farebbe Googlebot.",
          "Guarda la voce \"Indicizzazione consentita?\". Se c'è scritto no, ti dice anche perché (tag noindex, header, robots.txt).",
          "Clicca su \"Visualizza pagina sottoposta a scansione\" → scheda \"HTML\". Questo è l'HTML che ha ricevuto Google, già renderizzato. Cerca \"robots\" e \"canonical\" lì dentro.",
          "Nella stessa finestra c'è \"Ulteriori informazioni\" → \"Risposta HTTP\": qui vedi gli header, X-Robots-Tag compreso."
        ]
      },
      {
        "type": "paragraph",
        "content": "Perché insisto su questo strumento? Perché un trucco basato sullo user agent può ingannare il tuo browser, e anche un crawler come Screaming Frog impostato per presentarsi come Googlebot: alcuni script controllano l'indirizzo IP di chi chiede la pagina, non solo il nome. Il test live di Search Console parte dai server di Google. Lì non si scappa."
      },
      {
        "type": "paragraph",
        "content": "Per avere il quadro di tutto il sito, invece, vai su Indicizzazione → Pagine e guarda i motivi di esclusione. Se la voce \"Esclusa in base al tag 'noindex'\" contiene pagine che dovrebbero stare su Google, sai da dove partire."
      },
      {
        "type": "paragraph",
        "content": "E se vuoi un controllo a tappeto, Screaming Frog (anche la versione gratuita, fino a 500 URL) ha la colonna \"Indexability\" e la scheda \"Directives\", che riassumono meta robots, X-Robots-Tag e canonical pagina per pagina."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Hai trovato il noindex ma non sai da dove arriva?"
      },
      {
        "type": "paragraph",
        "content": "Se Search Console conferma il noindex ma nel pannello di WordPress e nel plugin SEO è tutto in ordine, vuol dire che qualcosa nel codice lo sta aggiungendo. A quel punto si va a cercare nei file."
      },
      {
        "type": "paragraph",
        "content": "Attenzione: prima di toccare qualsiasi cosa, fai un backup completo di file e database. Sempre. Non è un consiglio, è una regola."
      },
      {
        "type": "paragraph",
        "content": "Se hai accesso ai file del sito via SSH, una ricerca come questa dentro la cartella del sito ti mostra in quali file compare la parola \"noindex\":"
      },
      {
        "type": "code",
        "language": "bash",
        "content": "grep -rn \"noindex\" wp-content/"
      },
      {
        "type": "paragraph",
        "content": "Ne troverai diversi, soprattutto dentro i plugin SEO: è normale, è il loro mestiere. Quelli da guardare con sospetto sono nel tema, in plugin che non conosci, o in file dai nomi anonimi. Se non hai SSH, molti hosting hanno un file manager con la ricerca nel contenuto dei file, oppure scarichi tutto via FTP e cerchi con un editor come VS Code."
      },
      {
        "type": "paragraph",
        "content": "Altre cose da guardare:"
      },
      {
        "type": "list",
        "items": [
          "Il file functions.php del tema (e del tema child, se c'è): è il posto preferito per aggiungere codice che \"agisce di nascosto\" su tutto il sito.",
          "La cartella mu-plugins (wp-content/mu-plugins): i plugin che stanno lì si attivano da soli e non compaiono nella normale lista dei plugin. Se esiste e non sai cosa c'è dentro, fatti delle domande.",
          "Codice offuscato: righe con base64_decode, eval o stringhe lunghissime di caratteri senza senso. Non sempre sono malevole, ma nel tema di una PMI di solito non hanno motivo di esistere.",
          "Il file .htaccess, per l'header X-Robots-Tag di cui parlavamo sopra."
        ]
      },
      {
        "type": "paragraph",
        "content": "Un'ultima cosa. Un noindex inserito di nascosto non è sempre opera del fornitore: può arrivare da un tema o un plugin \"nullato\" (la versione craccata di un prodotto a pagamento, scaricata da siti poco raccomandabili) o da un attacco informatico. Prima di accusare qualcuno, quindi, raccogli i fatti: in che file sta il codice, da quando c'è (la data di modifica del file è un buon indizio), chi aveva accesso al sito. E se ti servono, conserva una copia del file così com'era."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come eviti di ritrovarti nella stessa situazione?"
      },
      {
        "type": "paragraph",
        "content": "Non serve diventare programmatori. Bastano tre abitudini."
      },
      {
        "type": "list",
        "items": [
          "Gli accessi devono essere tuoi: hosting, dominio, Search Console, Google Analytics. Il fornitore lo aggiungi come utente, non gli lasci in mano le chiavi di casa. Il giorno che cambi consulente, non devi chiedere il permesso a nessuno.",
          "Search Console attiva e con le email abilitate: quando le pagine escluse per noindex aumentano di colpo, Google te lo segnala. Basta leggere quelle email invece di archiviarle.",
          "Un controllo periodico, anche solo una volta al mese: il report Indicizzazione → Pagine e un test live sulla home e sulle due o tre pagine che ti portano più contatti. Dieci minuti."
        ]
      },
      {
        "type": "paragraph",
        "content": "E se un fornitore ti dice che \"Google ti banna ogni tre mesi\", chiedigli quale sia il motivo scritto in Search Console. Google, quando esclude una pagina, il motivo lo scrive sempre."
      },
      {
        "type": "paragraph",
        "content": "Un buon meccanico la macchina te la restituisce che va. E se ogni tre mesi si rompe lo stesso bullone, forse non è colpa del bullone."
      }
    ]
  },
  {
    "slug": "purchase-doppio-meta-woocommerce",
    "title": "Purchase doppio su Meta: quando WooCommerce conta ogni vendita due volte",
    "category": "meta-ads",
    "subcategory": "strategie-meta-ads",
    "image": "/images/purchase-doppio-meta-featured.webp",
    "date": "2026-11-20",
    "excerpt": "Le tue campagne Meta vendono il doppio di quanto incassi? Non è un miracolo. È un evento contato due volte. Vediamo come scovarlo.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Se c'è una cosa che fa felice un cliente, è aprire Ads Manager e vedere un ROAS che sembra uscito da un case study americano. Il problema è quando quel ROAS non trova riscontro nel conto corrente."
      },
      {
        "type": "paragraph",
        "content": "Mi è capitato pochi giorni fa con l'e-commerce di un frantoio calabrese: WordPress, WooCommerce, checkout gestito da FunnelKit e una campagna Advantage+ Vendite ottimizzata sull'evento Purchase. In Gestione eventi, dal 17 al 19 novembre, Meta registrava 38 acquisti. Gli ordini veri, nello stesso periodo, erano 19."
      },
      {
        "type": "paragraph",
        "content": "Non 30, non 25. Esattamente il doppio."
      },
      {
        "type": "paragraph",
        "content": "Quando un numero è il doppio preciso di un altro, non è sfortuna e non è \"l'algoritmo che ragiona a modo suo\". È un purchase doppio: lo stesso acquisto che arriva a Meta due volte. Ti racconto come l'ho trovato, perché il metodo vale più della soluzione."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Perché un Purchase doppio è un problema serio?"
      },
      {
        "type": "paragraph",
        "content": "Potresti pensare: \"Vabbè, i numeri sono gonfiati, basta dividerli per due mentalmente\". Sbagliato. O meglio: puoi farlo tu, ma l'algoritmo di Meta no."
      },
      {
        "type": "paragraph",
        "content": "Le conseguenze sono due, e la seconda è peggio della prima:"
      },
      {
        "type": "list",
        "items": [
          "Report falsi: conversioni e ROAS in Ads Manager risultano gonfiati di circa due volte. Se decidi il budget su quei numeri, stai investendo su una campagna che rende la metà di quello che pensi.",
          "Algoritmo addestrato male: una campagna Advantage+ ottimizzata sul Purchase impara da quell'evento chi compra e chi no. Se gli dai un segnale sbagliato, ottimizza su un segnale sbagliato."
        ]
      },
      {
        "type": "paragraph",
        "content": "Immagina un ristorante dove due camerieri battono in cassa lo stesso tavolo, ognuno con il proprio numero di scontrino. A fine serata l'incasso sulla carta è il doppio di quello nel cassetto. E siccome gli scontrini hanno numeri diversi, la cassa non ha modo di capire che si tratta dello stesso conto."
      },
      {
        "type": "paragraph",
        "content": "Tienilo a mente, perché è esattamente quello che stava succedendo."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "\"Ma non l'avevamo già risolto?\""
      },
      {
        "type": "paragraph",
        "content": "Ecco il dettaglio che rende la storia interessante. Mesi prima qualcuno aveva già messo uno snippet \"anti-doppione\" sul sito, e da allora tutti davano il problema per chiuso."
      },
      {
        "type": "paragraph",
        "content": "Nessuno, però, l'aveva verificato sui dati."
      },
      {
        "type": "paragraph",
        "content": "È la lezione numero uno, e te la do subito: \"risolto\" non vuol dire verificato. Uno snippet che dovrebbe togliere un evento duplicato va controllato confrontando gli eventi con gli ordini veri. Altrimenti è solo una speranza scritta in PHP."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come ti accorgi che il Purchase è doppio?"
      },
      {
        "type": "paragraph",
        "content": "Il modo più rapido è avere un evento di controllo: un evento che parte una sola volta per ordine e che non dipende dalla stessa integrazione del Purchase."
      },
      {
        "type": "paragraph",
        "content": "In questo caso c'era già, senza che nessuno ci facesse caso. FunnelKit manda un evento personalizzato, WooFunnels_Thankyou, che scatta una volta sola sulla pagina di ringraziamento. In Gestione eventi:"
      },
      {
        "type": "list",
        "items": [
          "Purchase: 38",
          "WooFunnels_Thankyou: 19"
        ]
      },
      {
        "type": "paragraph",
        "content": "Due numeri messi uno accanto all'altro, e il problema salta all'occhio. Se nel tuo setup non hai un evento del genere, il confronto lo fai con il numero di ordini in WooCommerce. Ma attenzione a come li conti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Attenzione: gli export degli ordini mentono per omissione"
      },
      {
        "type": "paragraph",
        "content": "La prima cosa che ho fatto è stata esportare gli ordini da FunnelKit. Peccato che l'export includa solo gli ordini con pagamento definitivo. I bonifici ancora in sospeso non ci sono."
      },
      {
        "type": "paragraph",
        "content": "E indovina quale ordine mancava? Proprio quello arrivato da Meta."
      },
      {
        "type": "paragraph",
        "content": "Se mi fossi fermato lì, avrei concluso che la campagna non aveva venduto nulla. Per contare gli ordini veri devi includere anche quelli in attesa di pagamento: nel periodo erano 17 pagati più 2 bonifici in sospeso. Totale 19. Il conto torna."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Da dove arriva il doppione?"
      },
      {
        "type": "paragraph",
        "content": "Qui di solito tutti pensano alla causa classica: il pixel nel browser e la Conversions API (o CAPI, cioè l'invio degli eventi direttamente dal server del sito a Meta, senza passare dal browser dell'utente) che mandano lo stesso Purchase senza essere deduplicati."
      },
      {
        "type": "paragraph",
        "content": "Può essere. Ma prima di toccare il codice, i dati vanno guardati. Io ho fatto tre controlli, in quest'ordine."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "1. I log della Conversions API di FunnelKit"
      },
      {
        "type": "paragraph",
        "content": "FunnelKit Pixel Tracking mandava gli eventi sia dal browser sia dal server, con un token CAPI generato a mano. I suoi log si trovano in WooCommerce → Stato → Log, nel file bwf_facebook_conversion_api. Prima però devi attivare l'opzione \"Enable Purchase Event Logs\" nelle impostazioni del plugin, altrimenti il file resta vuoto."
      },
      {
        "type": "paragraph",
        "content": "Risultato: un solo Purchase lato server per ogni ordine, con un event_id del tipo Purchase_<numero ordine>."
      },
      {
        "type": "paragraph",
        "content": "FunnelKit era pulito. Il colpevole era altrove."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "2. L'export orario di Gestione eventi, diviso per origine"
      },
      {
        "type": "paragraph",
        "content": "In Gestione eventi puoi scaricare i dati dell'evento Purchase suddivisi per ora e per origine (browser o server). Ho preso gli ultimi 28 giorni."
      },
      {
        "type": "list",
        "items": [
          "Browser: un solo Purchase in un mese.",
          "Server: circa due eventi per ogni ordine, già da fine ottobre."
        ]
      },
      {
        "type": "paragraph",
        "content": "Il browser mandava quasi niente per un motivo semplice: il sito usa iubenda con il blocco preventivo, quindi il pixel parte solo dopo il consenso ai cookie. E quasi nessuno lo dà."
      },
      {
        "type": "paragraph",
        "content": "Quindi il doppione non era il classico \"browser più server non deduplicati\". Erano due fonti server diverse che mandavano lo stesso acquisto."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "3. La pagina Integrazioni"
      },
      {
        "type": "paragraph",
        "content": "In Gestione eventi → Integrazioni trovi l'elenco di tutto ciò che è collegato al pixel. È la mappa del tracciamento, e va guardata prima di qualsiasi intervento. Ecco cosa c'era:"
      },
      {
        "type": "list",
        "items": [
          "Conversions API manuale: il token di FunnelKit.",
          "Partner WooCommerce: Meta for WooCommerce.",
          "Gateway dell'API Conversions + Signals Gateway: creato e mai finito. Nessun dominio configurato, quindi non riceve nulla.",
          "Meta Pixel: il pixel nel browser."
        ]
      },
      {
        "type": "paragraph",
        "content": "Il gateway mezzo configurato l'ho escluso: senza dominio non può mandare eventi. Restava un solo sospettato."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Il colpevole: Meta for WooCommerce"
      },
      {
        "type": "paragraph",
        "content": "Meta for WooCommerce era stato installato per un motivo preciso: sincronizzare il catalogo prodotti con Meta. Il problema è che, quando lo colleghi, attiva da solo anche il pixel e la Conversions API. Non te lo chiede. Lo fa e basta."
      },
      {
        "type": "paragraph",
        "content": "Quindi ogni ordine generava due Purchase lato server:"
      },
      {
        "type": "list",
        "items": [
          "uno da FunnelKit, con event_id = Purchase_<numero ordine>;",
          "uno da Meta for WooCommerce, con un event_id tutto suo."
        ]
      },
      {
        "type": "paragraph",
        "content": "E qui torniamo ai due camerieri. La deduplicazione di Meta (il meccanismo che riconosce due eventi uguali e ne tiene uno solo) funziona solo se i due eventi hanno lo stesso event_name e lo stesso event_id. Con due event_id diversi, per Meta sono due acquisti distinti. Due scontrini, due incassi."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Perché il vecchio snippet non funzionava?"
      },
      {
        "type": "paragraph",
        "content": "Lo snippet \"anti-doppione\" di mesi prima cercava di togliere il metodo inject_purchase_event di Meta for WooCommerce, ma solo da due hook (i punti di WordPress in cui i plugin si agganciano per eseguire il loro codice) e con una priorità fissa:"
      },
      {
        "type": "list",
        "items": [
          "woocommerce_thankyou a priorità 40;",
          "woocommerce_checkout_update_order_meta a priorità 10."
        ]
      },
      {
        "type": "paragraph",
        "content": "Le versioni recenti del plugin, però, agganciano il Purchase anche ad altri hook: i cambi di stato dell'ordine, i gateway di pagamento, con priorità diverse. Lo snippet chiudeva due porte e lasciava aperte le altre."
      },
      {
        "type": "paragraph",
        "content": "In buona sostanza: era stato scritto per una versione del plugin che non esisteva più."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "La soluzione: togliere il Purchase da ovunque sia agganciato"
      },
      {
        "type": "paragraph",
        "content": "Invece di indovinare hook e priorità, ho scritto uno snippet che li cerca tutti. Scorre ogni hook registrato in WordPress, a qualsiasi priorità, e rimuove i metodi del plugin di Meta che mandano il Purchase. Così non dipende dalla versione installata."
      },
      {
        "type": "paragraph",
        "content": "Attenzione: prima di toccare qualsiasi cosa, fai un backup completo del sito."
      },
      {
        "type": "paragraph",
        "content": "Poi aggiungi lo snippet con Code Snippets (o WPCode), impostato su \"Run everywhere\":"
      },
      {
        "type": "code",
        "language": "php",
        "content": "add_action( 'wp_loaded', function () {\n\tglobal $wp_filter;\n\t// I metodi di Meta for WooCommerce che mandano il Purchase\n\t$metodi = [ 'inject_purchase_event', 'inject_gateway_purchase_event' ];\n\t// Scorre tutti gli hook registrati, a qualsiasi priorità\n\tforeach ( $wp_filter as $hook => $wp_hook ) {\n\t\tif ( ! $wp_hook instanceof WP_Hook ) { continue; }\n\t\tforeach ( $wp_hook->callbacks as $priorita => $callbacks ) {\n\t\t\tforeach ( $callbacks as $cb ) {\n\t\t\t\t$f = $cb['function'];\n\t\t\t\t// Rimuove solo i metodi di classi \"facebook\" con quei nomi\n\t\t\t\tif ( is_array( $f ) && is_object( $f[0] )\n\t\t\t\t\t&& stripos( get_class( $f[0] ), 'facebook' ) !== false\n\t\t\t\t\t&& in_array( $f[1], $metodi, true ) ) {\n\t\t\t\t\tremove_action( $hook, $f, $priorita );\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n}, 5 );"
      },
      {
        "type": "paragraph",
        "content": "Il catalogo e la sincronizzazione dei prodotti restano attivi. Il Purchase lo manda solo FunnelKit, con il suo event_id coerente."
      },
      {
        "type": "paragraph",
        "content": "Piano B, se non bastasse: spegnere del tutto il tracciamento di Meta for WooCommerce con il filtro facebook_for_woocommerce_integration_pixel_enabled, facendogli restituire false. Prima però controlla che il filtro esista con quel nome nella versione del plugin che hai installato: questi plugin cambiano spesso."
      },
      {
        "type": "paragraph",
        "content": "Cosa non fare: scollegare l'integrazione WooCommerce da Meta Business per \"fare prima\". Rischi di rompere il catalogo, e se lo usi per le inserzioni dinamiche ti ritrovi con un problema più grosso di quello di partenza (se non sai di cosa parlo, ho scritto un articolo sui [DPA per le Meta Ads](/meta-ads/dpa-per-le-meta-ads/))."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Ha funzionato?"
      },
      {
        "type": "paragraph",
        "content": "Lo snippet è attivo dal 19 novembre e il sito funziona regolarmente. Il controllo vero, però, è uno solo: sul prossimo ordine reale, nell'export orario di Gestione eventi, deve comparire un solo evento server."
      },
      {
        "type": "paragraph",
        "content": "Mentre scrivo quell'ordine non è ancora arrivato, quindi l'esito non te lo posso dare. Appena lo vedo, aggiorno l'articolo con il numero vero."
      },
      {
        "type": "paragraph",
        "content": "E no, non ti scrivo \"risolto\" prima di averlo visto. Sarebbe un po' ridicolo, dopo tutto quello che ti ho raccontato."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa mi porto a casa da questo caso"
      },
      {
        "type": "list",
        "items": [
          "Un evento di controllo ti salva: un evento che parte una volta per ordine, come WooFunnels_Thankyou, rende evidente il doppione senza bisogno di analisi complicate.",
          "Il doppione non è sempre browser più server: può venire da due integrazioni server diverse, ognuna con il suo event_id.",
          "Collegare il catalogo attiva anche il tracciamento: se usi Meta for WooCommerce solo per i prodotti e il tracciamento lo gestisce già un altro plugin, controlla subito che non stia mandando eventi anche lui.",
          "La pagina Integrazioni viene prima del codice: elenca tutte le fonti collegate al pixel, comprese quelle configurate a metà.",
          "Il consenso cambia la diagnosi: con un blocco cookie rigido il pixel nel browser manda pochissimo, e la Conversions API diventa la tua unica fonte affidabile. Se è doppia lei, è doppio tutto."
        ]
      },
      {
        "type": "paragraph",
        "content": "Alla fine il problema non era tecnico, era di cassa: due camerieri, due scontrini, un tavolo solo. E un titolare convinto di aver incassato il doppio. Prima di aumentare il budget di una campagna che va benissimo, conta i piatti in cucina."
      }
    ]
  },
  {
    "slug": "tag-categorie-seo-tassonomie",
    "title": "Tag e categorie in SEO: come usare le tassonomie senza riempire Google di pagine inutili",
    "category": "seo",
    "subcategory": "copywriting",
    "image": "/images/tag-categorie-seo-featured.png",
    "imageAiGenerated": true,
    "date": "2026-11-23",
    "excerpt": "Hai più tag che articoli? Non sei il solo. Ed è uno dei modi più rapidi per riempire Google di pagine che nessuno cercherà mai. Vediamo come rimettere ordine.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Uno degli equivoci più diffusi tra chi gestisce un blog è che i tag servano alla SEO. Più tag metti, più parole chiave \"copri\", più Google ti trova. Così ogni articolo esce con quindici etichette in fondo, alcune scritte in maiuscolo, altre al plurale, altre ancora con un errore di battitura che nessuno ha mai corretto."
      },
      {
        "type": "paragraph",
        "content": "Sbagliato. O meglio: tag e categorie possono aiutare la SEO, eccome. Ma solo se sono pensati come una struttura, non come un posto dove buttare parole chiave. Usati male, producono l'effetto opposto: centinaia di pagine vuote e quasi identiche che Google deve scansionare, valutare e, nella maggior parte dei casi, ignorare."
      },
      {
        "type": "paragraph",
        "content": "In questa guida vediamo cosa sono le tassonomie, che differenza c'è tra categorie e tag dal punto di vista SEO, quali danni possono fare e come si fa pulizia senza perdere traffico."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cos'è una tassonomia (e perché Google se ne accorge)?"
      },
      {
        "type": "paragraph",
        "content": "Tassonomia è una parola difficile per una cosa semplice: un sistema per classificare i contenuti. In WordPress le tassonomie predefinite sono due, categorie e tag. Poi ci sono quelle personalizzate: negli e-commerce WooCommerce, per esempio, le categorie prodotto, i tag prodotto e gli attributi (taglia, colore, materiale) sono tutte tassonomie."
      },
      {
        "type": "paragraph",
        "content": "Il punto che sfugge a molti è questo: ogni termine di una tassonomia genera una pagina. Crei il tag \"Google Ads\"? Il CMS crea in automatico un archivio, tipo tuosito.it/tag/google-ads/, che elenca tutti gli articoli con quel tag. Ha un suo URL, un suo title, finisce nella sitemap e Google lo può indicizzare."
      },
      {
        "type": "paragraph",
        "content": "Quindi un blog con 80 articoli e 400 tag non è un sito di 80 pagine. È un sito di quasi 500 pagine, di cui più dell'80% sono elenchi generati da un software. Google se ne accorge."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Che differenza c'è tra categorie e tag?"
      },
      {
        "type": "paragraph",
        "content": "Pensa al supermercato sotto casa."
      },
      {
        "type": "paragraph",
        "content": "Le categorie sono le corsie: pasta, detersivi, surgelati, ortofrutta. Sono poche, stabili, e ogni prodotto sta in una corsia sola. Nessuno mette gli spaghetti un po' tra la pasta e un po' tra i detersivi. Se entri e cerchi la pasta, sai dove andare."
      },
      {
        "type": "paragraph",
        "content": "I tag sono i bollini sulle confezioni: \"senza glutine\", \"bio\", \"in offerta\", \"prodotto in Calabria\". Attraversano le corsie: trovi il bollino \"bio\" sulla pasta, sul latte e sulle mele. Servono a chi cerca una caratteristica precisa, non un reparto."
      },
      {
        "type": "paragraph",
        "content": "Tradotto in SEO:"
      },
      {
        "type": "list",
        "items": [
          "Categorie: gerarchiche (possono avere sottocategorie), poche, obbligatorie. Ogni articolo dovrebbe averne una principale. Disegnano l'architettura del sito, cioè il modo in cui le pagine sono organizzate e collegate tra loro, e sono la base dei percorsi di navigazione e delle breadcrumb (le \"briciole di pane\" in cima alla pagina, tipo Home → SEO → Guide alla SEO tecnica).",
          "Tag: piatti (nessuna gerarchia), facoltativi, trasversali. Collegano contenuti che stanno in categorie diverse ma parlano della stessa cosa."
        ]
      },
      {
        "type": "paragraph",
        "content": "Il problema è che il supermercato i bollini li stampa con criterio. Molti blog invece li stampano a caso, uno per ogni parola che viene in mente in quel momento."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Perché i tag possono fare danni alla SEO?"
      },
      {
        "type": "paragraph",
        "content": "Di per sé un tag non fa male a nessuno. Il danno arriva quando se ne creano troppi, senza regole. Ecco cosa succede."
      },
      {
        "type": "list",
        "items": [
          "Pagine vuote: un tag usato su un solo articolo genera un archivio con un solo articolo dentro. Una pagina che non aggiunge niente rispetto all'articolo stesso. Google la chiama thin content (contenuto scarno, con poco o nessun valore), e un sito pieno di pagine così rischia di essere valutato peggio nel suo insieme.",
          "Duplicati: \"SEO\", \"seo tecnica\", \"SEO tecnica\" e \"Seo-tecnica\" sono quattro tag diversi per il CMS e quattro pagine quasi identiche per Google. Lo stesso vale per tag e categorie con lo stesso nome: la categoria \"Google Ads\" e il tag \"Google Ads\" mostrano più o meno gli stessi articoli.",
          "Cannibalizzazione: quando più pagine dello stesso sito competono per la stessa ricerca, Google fa fatica a scegliere quale mostrare. A volte sceglie l'archivio del tag invece dell'articolo che hai scritto con tanta cura. Ed è una scelta che non ti piacerà.",
          "Crawl budget sprecato: il crawl budget è, in parole povere, la quantità di pagine che Googlebot è disposto a scansionare sul tuo sito in un certo periodo. Su un blog piccolo non è un problema serio. Su un e-commerce con migliaia di prodotti e combinazioni di filtri, invece, ogni pagina inutile è tempo tolto a quelle che contano.",
          "Link interni dispersi: ogni pagina di tag riceve link da tutti gli articoli che la usano. Quei link potrebbero spingere le pagine importanti, e invece alimentano archivi che non portano nemmeno una visita."
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Quando i tag funzionano davvero?"
      },
      {
        "type": "paragraph",
        "content": "C'è un tipo di sito dove i tag possono lavorare bene: i giornali online. Lì i tag non sono bollini attaccati a caso. Sono le persone, i luoghi e i fatti di cui si parla ogni giorno: il nome di un sindaco, la squadra di calcio della città, un'inchiesta giudiziaria."
      },
      {
        "type": "paragraph",
        "content": "Mi è capitato di lavorare su un quotidiano online calabrese impostato proprio così. Negli ultimi 16 mesi le sue pagine tag hanno raccolto circa 15.900 impressioni e 165 clic da Google. Il tag dedicato a un ex sindaco della zona è comparso in media in decima posizione per la ricerca del suo nome, con quasi 470 impressioni. Altri tag sono usciti in prima pagina per la squadra di calcio cittadina, per un'inchiesta giudiziaria e perfino per un formaggio tipico silano."
      },
      {
        "type": "paragraph",
        "content": "Numeri piccoli? Sì, e non ho intenzione di gonfiarli. Ma raccontano due cose utili."
      },
      {
        "type": "paragraph",
        "content": "La prima: per Google una pagina tag è una pagina come un'altra. Se raccoglie tanti articoli su una persona o su un fatto, e il suo nome corrisponde a una ricerca reale, si posiziona. Per un giornale locale, il tag con il nome del sindaco è di fatto la pagina più completa del web su quel sindaco."
      },
      {
        "type": "paragraph",
        "content": "La seconda: un tag vive finché qualcuno lo alimenta. I picchi sono arrivati tutti tra luglio e ottobre 2025, quando la redazione era seguita anche dal punto di vista SEO e i giornalisti inserivano i tag in ogni articolo. Poi quel lavoro si è fermato, i giornalisti hanno smesso di mettere i tag, e la curva si è appiattita. Non è cambiato Google. È cambiato il modo di lavorare in redazione."
      },
      {
        "type": "paragraph",
        "content": "Ecco l'andamento delle sole pagine tag negli ultimi 16 mesi: 165 clic e circa 15.900 impressioni in tutto. I picchi sono concentrati all'inizio; da quando i tag non vengono più inseriti, la curva resta piatta."
      },
      {
        "type": "image",
        "src": "/images/tag-quotidiano-search-console-16-mesi.webp",
        "alt": "Search Console: clic e impressioni delle pagine tag di un quotidiano online negli ultimi 16 mesi, con i picchi nei primi mesi"
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Qual è la forza di tag e categorie? I link interni"
      },
      {
        "type": "paragraph",
        "content": "Qui ti do un mio modesto parere, frutto di quello che ho visto su questo e su altri siti: la forza di tag e categorie sta nei link interni."
      },
      {
        "type": "paragraph",
        "content": "Pensaci. Ogni articolo che usa il tag \"nome del sindaco\" contiene un link verso la pagina di quel tag. Cento articoli, cento link interni che puntano tutti nello stesso posto, e tutti con lo stesso testo. Pochissime pagine di un sito ricevono così tanti link. E nell'altro senso, la pagina tag linka a sua volta tutti quegli articoli: per Google è un hub (un punto di snodo) che raccoglie tutto quello che il sito ha scritto su quell'argomento."
      },
      {
        "type": "paragraph",
        "content": "È anche il motivo per cui, quando i giornalisti smettono di inserire i tag, la pagina perde forza: niente articoli nuovi, niente link nuovi, niente contenuto fresco. La pagina resta lì, ferma, mentre Google premia chi su quella persona continua a pubblicare."
      },
      {
        "type": "paragraph",
        "content": "Ed è la stessa ragione per cui, su un blog con tag usati una volta sola, quei link diventano un problema invece che una risorsa: spingono pagine che non hanno niente da offrire."
      },
      {
        "type": "paragraph",
        "content": "Con i tag sui fatti di cronaca, poi, c'è anche un altro fattore: l'interesse delle persone sale e scende insieme alla notizia. Ne ho parlato nell'articolo sulle [keyword a tempo determinato](/seo/keyword-a-tempo-determinato-seo-editoriale/)."
      },
      {
        "type": "paragraph",
        "content": "La lezione, per chi gestisce una testata: i tag sulle persone e sui fatti vanno tenuti indicizzati e curati. Un tag per persona, scritto sempre nello stesso modo (niente \"Mario Rossi\" in un articolo e \"sindaco Rossi\" in quello dopo), con un title che dica cosa trova l'utente. Su un blog aziendale con trenta articoli, invece, quella stessa strategia produce solo pagine vuote."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Le pagine categoria possono posizionarsi su Google?"
      },
      {
        "type": "paragraph",
        "content": "Eccome. Anzi, spesso sono le pagine che lavorano di più, soprattutto negli e-commerce: chi cerca \"scarpe da trekking donna\" vuole vedere un elenco di scarpe da trekking da donna, cioè esattamente una pagina categoria. Non una scheda prodotto, non un articolo del blog."
      },
      {
        "type": "paragraph",
        "content": "Il problema è che di solito vengono lasciate così come le crea il CMS: un titolo, un elenco di anteprime, una paginazione. Nessun testo, nessun motivo per cui Google dovrebbe preferirle a quelle dei concorrenti."
      },
      {
        "type": "paragraph",
        "content": "Se vuoi che una categoria si posizioni, trattala come una landing page:"
      },
      {
        "type": "list",
        "items": [
          "Title e meta description scritti a mano, non generati in automatico dal plugin con la formula \"Archivi della categoria X\".",
          "Un testo introduttivo che spieghi cosa trova l'utente in quella sezione e perché. Non serve un romanzo: bastano poche righe utili in cima, e un approfondimento più lungo in fondo se l'argomento lo merita.",
          "Link verso i contenuti più importanti della categoria, scelti da te e non solo in ordine di data.",
          "Un nome che corrisponda a come le persone cercano. \"Guide pratiche\" è un nome bellissimo per la redazione e inutile per Google. \"Guide alla SEO tecnica\" dice cosa c'è dentro."
        ]
      },
      {
        "type": "paragraph",
        "content": "È quello che faccio anche qui su Perseo: ogni categoria, come le [guide alla SEO copywriting](/category/seo/copywriting/), ha una sua descrizione, pensata per chi ci arriva da Google e non sa ancora cosa troverà."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Quante categorie e quanti tag servono?"
      },
      {
        "type": "paragraph",
        "content": "Dipende. Ma qualche regola pratica la posso dare, ed è quella che applico quando riordino un sito."
      },
      {
        "type": "paragraph",
        "content": "Per le categorie:"
      },
      {
        "type": "list",
        "items": [
          "Poche e stabili: su un blog aziendale, tra 5 e 10 categorie principali bastano quasi sempre. Se ne hai 40, probabilmente alcune sono in realtà tag travestiti.",
          "Massimo due livelli: categoria e sottocategoria. Oltre, l'utente si perde e le pagine finiscono troppo in profondità rispetto alla home.",
          "Una categoria principale per articolo: puoi assegnarne due, ma scegli quella principale (Yoast e Rank Math te lo fanno indicare), perché è quella che finisce nella breadcrumb e, se la usi nei permalink, nell'URL.",
          "Mai \"Senza categoria\": è la categoria predefinita di WordPress. Rinominala o assegnane una vera a ogni articolo."
        ]
      },
      {
        "type": "paragraph",
        "content": "Per i tag:"
      },
      {
        "type": "list",
        "items": [
          "Un tag ha senso solo se raccoglie più articoli: la mia soglia è almeno 4-5. Se sai già che un tag verrà usato una volta sola, non crearlo.",
          "Una lista chiusa: decidi in anticipo quali tag esistono e scrivili da qualche parte, anche in un foglio condiviso. Chi scrive sceglie da quella lista, non inventa.",
          "Mai un tag uguale a una categoria: se esiste la categoria \"Meta Ads\", il tag \"Meta Ads\" è un doppione.",
          "Da 2 a 5 tag per articolo: oltre, stai facendo keyword stuffing (il riempimento forzato di parole chiave) con un altro nome."
        ]
      },
      {
        "type": "paragraph",
        "content": "Su un blog piccolo, la risposta più onesta a volte è: i tag non ti servono proprio. Le categorie bastano e avanzano."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Gli archivi dei tag vanno indicizzati o no?"
      },
      {
        "type": "paragraph",
        "content": "Non c'è una risposta valida per tutti. Hai tre opzioni principali."
      },
      {
        "type": "list",
        "items": [
          "Noindex, follow: dici a Google di non mostrare gli archivi dei tag nei risultati, ma di seguire i link che contengono. È la scelta più comune e la più prudente quando i tag sono tanti e nessuno porta traffico. Tieni presente che Google ha spiegato che, se una pagina resta in noindex a lungo, col tempo smette di seguirne anche i link: il \"follow\" quindi non è una garanzia per sempre.",
          "Eliminazione con redirect 301: cancelli i tag inutili e reindirizzi il loro URL verso la pagina più vicina (la categoria corrispondente, un tag più generale o l'articolo principale). Il redirect 301 dice a Google \"questa pagina è stata spostata definitivamente qui\". È la soluzione più pulita quando i tag sono davvero spazzatura.",
          "Valorizzazione: tieni indicizzati i pochi tag che hanno senso e li tratti come le categorie, con testo, title e meta description. Ha senso quando un tag intercetta una ricerca reale che nessun'altra pagina del sito copre, come i tag su persone e fatti del quotidiano di cui parlavo sopra."
        ]
      },
      {
        "type": "paragraph",
        "content": "Nella pratica, quasi sempre il risultato è un mix: pochi tag valorizzati, gli altri unificati o eliminati, e il noindex sugli archivi che restano solo per la navigazione interna."
      },
      {
        "type": "paragraph",
        "content": "Una cosa da evitare: mettere in noindex le categorie per riflesso, solo perché \"gli archivi sono contenuti duplicati\". Le categorie, se costruite bene, sono pagine che possono portarti traffico. Spegnerle è come chiudere le corsie del supermercato e lasciare aperti solo i bollini."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "La categoria va messa nell'URL?"
      },
      {
        "type": "paragraph",
        "content": "È una scelta che va fatta all'inizio, perché cambiarla dopo costa."
      },
      {
        "type": "paragraph",
        "content": "Gli URL con la categoria (tuosito.it/seo/titolo-articolo/) hanno un vantaggio: raccontano a utenti e motori di ricerca in quale sezione si trova la pagina. Lo svantaggio è che legano l'URL alla categoria. Se domani sposti un articolo da \"SEO\" a \"Analisi dei dati\", il suo URL cambia, e ti serve un redirect 301 dal vecchio al nuovo."
      },
      {
        "type": "paragraph",
        "content": "Gli URL senza categoria (tuosito.it/titolo-articolo/) sono più corti e non si rompono mai quando riorganizzi le sezioni. In WordPress la struttura si imposta in Impostazioni → Permalink."
      },
      {
        "type": "paragraph",
        "content": "Non c'è una scelta giusta in assoluto. C'è quella che non cambierai fra sei mesi. E se hai già un sito avviato e posizionato, il consiglio è uno solo: non toccare la struttura dei permalink a cuor leggero, perché vuol dire cambiare gli URL di tutto il sito in un colpo. Se proprio devi farlo, ti servono redirect pagina per pagina: trovi come impostarli nella [guida pratica all'.htaccess](/seo/guida-pratica-all-htaccess-redirect-cache-e-seo-tecnica/)."
      },
      {
        "type": "paragraph",
        "content": "Una nota sul prefisso /category/: WordPress lo aggiunge di default agli archivi (tuosito.it/category/seo/). Yoast e Rank Math hanno un'opzione per toglierlo e ottenere URL più puliti. Va bene farlo, ma su un sito già indicizzato verifica che i vecchi indirizzi vengano reindirizzati ai nuovi."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "E negli e-commerce?"
      },
      {
        "type": "paragraph",
        "content": "Negli e-commerce le tassonomie pesano ancora di più, perché alle categorie si aggiungono gli attributi e i filtri: taglia, colore, prezzo, marca. Ogni combinazione di filtri può generare un URL diverso, tipo /scarpe/?colore=rosso&taglia=38, e le combinazioni possibili diventano migliaia in un attimo. È quella che in gergo si chiama navigazione a faccette."
      },
      {
        "type": "paragraph",
        "content": "Qui il ragionamento è lo stesso dei tag, solo moltiplicato:"
      },
      {
        "type": "list",
        "items": [
          "le combinazioni che corrispondono a ricerche reali (\"scarpe da trekking donna\", \"olio extravergine calabrese biologico\") possono meritare una pagina vera, indicizzabile, con il suo testo;",
          "tutte le altre vanno tenute fuori dall'indice, con il tag canonical (un'indicazione nel codice che dice a Google quale versione della pagina considerare principale) verso la categoria madre o con il noindex."
        ]
      },
      {
        "type": "paragraph",
        "content": "Ne parlo più nel dettaglio nell'articolo su [come gestire i contenuti copiati e duplicati](/seo/come-gestire-i-contenuti-copiati-e-duplicati-del-tuo-sito/)."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come fare pulizia in tag e categorie senza perdere traffico?"
      },
      {
        "type": "paragraph",
        "content": "Se hai già un sito con una giungla di tag, ecco il metodo, passo per passo."
      },
      {
        "type": "paragraph",
        "content": "Attenzione: prima di qualsiasi intervento, fai un backup completo di file e database. Unire ed eliminare termini in WordPress non si annulla con Ctrl+Z."
      },
      {
        "type": "list",
        "items": [
          "Fai l'inventario: In WordPress vai su Articoli → Tag e ordina per numero di articoli (la colonna \"Conteggio\"). Già così vedi quanti tag hanno un solo articolo. Per avere tutti gli URL in un file, lancia Screaming Frog (la versione gratuita arriva a 500 URL) e filtra gli indirizzi che contengono /tag/ e /category/.",
          "Controlla il traffico: In Search Console vai su \"Rendimento\" → \"Risultati della ricerca\", aggiungi un filtro Pagina che contiene \"/tag/\" e imposta gli ultimi 16 mesi. Nella scheda \"Pagine\" vedi quali archivi di tag hanno portato clic. Spoiler: di solito pochissimi.",
          "Classifica ogni termine: Per ognuno decidi una di tre strade: tienilo (ha articoli e traffico), uniscilo (è un doppione di un altro tag o di una categoria), eliminalo (un solo articolo, zero clic, nessun senso).",
          "Unisci i doppioni: WordPress non ha una funzione nativa per unire due tag: ti serve un plugin per la gestione dei termini, oppure riassegni gli articoli a mano se sono pochi. Gli Strumenti di WordPress includono anche un convertitore tra categorie e tag, utile quando una categoria andrebbe declassata a tag (o viceversa).",
          "Imposta i redirect 301: Per ogni tag eliminato o unito, reindirizza il vecchio URL verso la pagina più pertinente. Con il plugin Redirection lo fai da Strumenti → Redirection, senza toccare il file .htaccess. Se l'archivio non aveva traffico né link esterni, puoi anche lasciarlo andare in [404](/seo/errori-404-sul-tuo-sito/): non è un dramma.",
          "Decidi sull'indicizzazione dei tag rimasti: Con Yoast: Yoast SEO → Impostazioni → Tassonomie → Tag, e disattivi \"Mostra i tag nei risultati di ricerca\". Con Rank Math il percorso è Titoli & Meta → Tag. In entrambi i casi gli archivi spariscono anche dalla sitemap.",
          "Sistema le categorie: Rinomina quelle vaghe, scrivi title, meta description e testo introduttivo per le principali, elimina \"Senza categoria\".",
          "Monitora: Nelle settimane successive controlla in Search Console il report Indicizzazione → Pagine: le pagine dei tag passeranno tra quelle escluse, ed è quello che vuoi. Tieni d'occhio anche il traffico delle pagine principali. Se fai le cose con calma, non dovresti vedere scossoni."
        ]
      },
      {
        "type": "paragraph",
        "content": "Un consiglio: se i tag da eliminare sono centinaia, non farlo tutto in un pomeriggio. Procedi a blocchi, partendo da quelli con un solo articolo e zero clic. Sono quelli che non rischi di rimpiangere. È lo stesso principio che vale quando [modifichi una pagina già posizionata](/seo/modificare-una-pagina-senza-perdere-il-posizionamento-seo/): un passo alla volta, e si controlla."
      },
      {
        "type": "paragraph",
        "content": "Il supermercato funziona perché le corsie sono poche e chiare, e i bollini li stampa qualcuno che sa cosa sta facendo. Un sito non è diverso: prima le corsie, poi, se proprio servono, i bollini. Mai il contrario."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Domande frequenti su tag e categorie"
      },
      {
        "type": "heading",
        "level": 3,
        "content": "I tag aiutano il posizionamento?"
      },
      {
        "type": "paragraph",
        "content": "Non direttamente. Un tag non è una parola chiave che \"segnali\" a Google: è una pagina di archivio in più. Aiuta solo se quella pagina è utile all'utente e corrisponde a una ricerca reale, come succede nei giornali online con i tag su persone, luoghi e fatti."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Meglio categorie o tag?"
      },
      {
        "type": "paragraph",
        "content": "Servono a cose diverse. Le categorie organizzano il sito e sono indispensabili. I tag sono facoltativi: su un blog piccolo spesso se ne può fare a meno."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Devo mettere in noindex gli archivi dei tag?"
      },
      {
        "type": "paragraph",
        "content": "Se i tag sono tanti e non portano traffico, sì: noindex o, meglio ancora, unificazione ed eliminazione con redirect. Se un tag porta clic e risponde a una ricerca precisa, valorizzalo invece di spegnerlo."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Posso assegnare un articolo a più categorie?"
      },
      {
        "type": "paragraph",
        "content": "Sì, ma scegli sempre una categoria principale. È quella che finisce nella breadcrumb e, se la usi nei permalink, nell'URL."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Cancellare un tag fa perdere posizionamento?"
      },
      {
        "type": "paragraph",
        "content": "Di solito no, se l'archivio non portava traffico. Se invece portava clic, prima di eliminarlo imposta un redirect 301 verso la pagina più vicina."
      }
    ]
  },
  {
    "slug": "creativita-advantage-plus-ia-rischi",
    "title": "Creatività Advantage+ con l'IA: perché rischi di storpiare il brand del tuo cliente",
    "category": "meta-ads",
    "subcategory": "creativita-meta-ads",
    "image": "/images/creativita-ia-brand-storpiato-featured.webp",
    "imageAiGenerated": true,
    "date": "2026-12-02",
    "excerpt": "Hai mai attivato la generazione di immagini di Meta e pensato \"wow\"? Poi hai guardato l'etichetta del prodotto. Vediamo perché conviene rimettere mano alla fotocamera.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Lo confesso: la prima volta che ho attivato la generazione di immagini nelle creatività Advantage+ di Meta sono rimasto a bocca aperta. Avevo caricato una grafica fatta su Canva, onesta e un po' piatta, e Ads Manager me l'ha restituita trasformata: luci da studio fotografico, sfondo ambientato, profondità. Roba che sembrava uscita da un'agenzia milanese."
      },
      {
        "type": "paragraph",
        "content": "Poi ho ingrandito l'anteprima. E ho guardato l'etichetta."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa succede quando lasci le creatività in mano all'IA di Meta?"
      },
      {
        "type": "paragraph",
        "content": "Mi è capitato con una latta, il prodotto di un cliente. L'immagine di partenza era pulita: la latta in primo piano, l'etichetta perfettamente leggibile, il logo al suo posto. Nelle varianti generate dall'IA la latta c'era ancora, ambientata benissimo. L'etichetta invece era completamente deformata: lettere inventate, parole scomposte, una grafica che con l'originale non aveva più niente a che fare. Non era un dettaglio da sistemare con un ritocco. Era un'altra etichetta."
      },
      {
        "type": "paragraph",
        "content": "Ho dovuto abbandonare l'idea. Tutte quelle varianti spettacolari sono rimaste lì, inutilizzabili."
      },
      {
        "type": "paragraph",
        "content": "In buona sostanza: un'inserzione bellissima per un marchio che non esiste."
      },
      {
        "type": "paragraph",
        "content": "Non è un difetto di quel giorno o di quell'account. I modelli che generano immagini (Meta AI, ma anche Gemini e gli altri) non \"leggono\" il testo come facciamo noi: lo trattano come una forma da ridisegnare. E quando ridisegnano una forma che non capiscono, la reinventano. Su uno sfondo va benissimo. Su un logo, no."
      },
      {
        "type": "paragraph",
        "content": "Il problema vero è che queste ottimizzazioni lavorano in automatico. Tu carichi un'immagine, Meta ne produce le varianti e le mostra al pubblico che ritiene più adatto. Se non controlli l'anteprima di ogni posizionamento, quell'etichetta storpiata può girare per giorni nel feed di migliaia di persone. Con il budget del tuo cliente."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Dove si attivano (e si disattivano) queste ottimizzazioni?"
      },
      {
        "type": "paragraph",
        "content": "A livello di inserzione, nella sezione dedicata alle creatività Advantage+, trovi l'elenco delle ottimizzazioni automatiche. Le due che ci interessano le riconosci dal bollino \"Meta AI\":"
      },
      {
        "type": "image",
        "src": "/images/advantage-generazione-immagini.webp",
        "alt": "Opzione \"Generazione di immagini per le creatività Advantage+\" in Ads Manager, con il bollino Meta AI"
      },
      {
        "type": "image",
        "src": "/images/advantage-generazione-video.webp",
        "alt": "Opzione \"Generazione di video per le creatività Advantage+\" in Ads Manager, con il bollino Meta AI"
      },
      {
        "type": "paragraph",
        "content": "La descrizione è la stessa per entrambe: \"Aggiungi i contenuti multimediali generati per diversificare le tue creatività\". Tradotto:"
      },
      {
        "type": "list",
        "items": [
          "Generazione di immagini per le creatività Advantage+: crea nuove versioni della tua immagine, cambiando sfondo, ambientazione e luci.",
          "Generazione di video per le creatività Advantage+: anima un'immagine statica o rimonta i tuoi video, aggiungendo movimento ed effetti."
        ]
      },
      {
        "type": "paragraph",
        "content": "Attenzione: per molto tempo Meta ha tenuto diverse ottimizzazioni attive di default, e chi non se ne accorgeva le ritrovava accese senza averle mai scelte. Da quest'anno Meta dichiara che le tue preferenze di disattivazione restano salvate anche per le campagne successive. Controlla comunque a ogni nuova inserzione: è un attimo, e ti evita una telefonata imbarazzante."
      },
      {
        "type": "paragraph",
        "content": "Se vuoi provarle (e non sarò io a dirti di non farlo), fallo su prodotti senza testo in vista o su immagini dove il marchio non è il protagonista. E guarda l'anteprima di ogni posizionamento, non solo quella del feed."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Perché un'immagine generata con l'IA si riconosce in mezzo secondo?"
      },
      {
        "type": "paragraph",
        "content": "L'etichetta storpiata è il caso più evidente, ma non è il punto principale. Il punto è che le immagini generate con l'IA si somigliano tutte."
      },
      {
        "type": "paragraph",
        "content": "Scorri il feed per cinque minuti e le noterai: la stessa luce calda e morbida, gli stessi colori saturi, la pelle troppo liscia, gli sfondi sfocati sempre allo stesso modo, quella patina \"da render\" che non trovi in nessuna foto vera. I modelli sono addestrati su materiale simile e tendono a produrre risultati simili: stessi font, stesse palette, stesse maschere."
      },
      {
        "type": "paragraph",
        "content": "Il risultato è che l'utente le riconosce prima ancora di leggere il testo. E le riconosce come pubblicità generica, quindi scrolla."
      },
      {
        "type": "paragraph",
        "content": "C'è poi un tema di fiducia. Se il tuo cliente vende un prodotto artigianale, un olio, un vino, un servizio fatto da persone vere, mostrare un mondo finto è un controsenso. Stai dicendo \"fidati di noi\" con un'immagine che, per definizione, non è mai esistita."
      },
      {
        "type": "paragraph",
        "content": "E sì, lo dico consapevole che molte copertine di questo blog sono generate con l'IA, compresa quella di questo articolo (lo trovi scritto nella pagina sull'[uso dell'intelligenza artificiale](/uso-intelligenza-artificiale/)). Una copertina di un articolo però non deve venderti niente. Un'inserzione sì."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa conviene fare, allora?"
      },
      {
        "type": "paragraph",
        "content": "Tornare al \"fai da te\". O meglio: tornare a girare e a fotografare davvero, e usare i programmi di montaggio per la post-produzione."
      },
      {
        "type": "paragraph",
        "content": "Fino a qualche anno fa poteva sembrare un consiglio da nostalgico. Oggi è il contrario: se tutti generano con l'IA, il contenuto girato dal vivo è quello che si distingue. E produrlo non è mai stato così facile."
      },
      {
        "type": "paragraph",
        "content": "Ecco un flusso di lavoro che funziona anche con poco budget:"
      },
      {
        "type": "list",
        "items": [
          "Riprendi la scena vera. Il prodotto in mano, il laboratorio, il titolare che lavora, il cliente che lo usa. Va bene la fotocamera (la tua vecchia Canon nell'armadio, una Sony, una Nikon) e va bene anche lo smartphone. Conta che la scena sia autentica.",
          "Cura due cose sole: luce e audio. Luce naturale da una finestra laterale e un microfono a clip da pochi euro fanno più differenza di qualsiasi filtro.",
          "Monta con un programma vero. CapCut per partire in fretta e per i formati verticali, Final Cut Pro se lavori su Mac, DaVinci Resolve se vuoi un software professionale gratuito con una correzione colore di livello.",
          "Il testo aggiungilo tu, in montaggio. Titoli, prezzo, logo e call to action li metti in post-produzione, con il font del brand. Così restano leggibili e identici in ogni formato.",
          "Prepara i formati a mano. 9:16 per Reels e Storie, 4:5 o 1:1 per il feed. Caricali come asset separati invece di lasciare che sia Meta a ritagliare e ricostruire l'immagine."
        ]
      },
      {
        "type": "paragraph",
        "content": "L'IA, in questo flusso, può comunque darti una mano dove non tocca il brand: sottotitoli automatici, pulizia dell'audio, idee per il copy. È uno strumento in post-produzione, non l'autore della scena."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Quindi l'IA nelle Meta Ads va spenta del tutto?"
      },
      {
        "type": "paragraph",
        "content": "Dipende."
      },
      {
        "type": "paragraph",
        "content": "Le ottimizzazioni che lavorano sulla distribuzione, sul formato o sulle varianti di testo possono avere senso, purché le controlli. Quelle che ridisegnano l'immagine o il video del prodotto, invece, le terrei spente ogni volta che c'è un marchio, un'etichetta o un volto da proteggere. Che, nelle campagne vere, è quasi sempre."
      },
      {
        "type": "paragraph",
        "content": "Le immagini generate dall'IA sono come i fiori di plastica: da lontano fanno la loro figura, non appassiscono mai e costano poco. Ma nessuno li regala alla persona che vuole conquistare. Se vuoi che il tuo brand venga scelto, mostragli qualcosa di vero: anche un po' storto, anche girato in un pomeriggio, ma con l'etichetta giusta."
      }
    ]
  },
  {
    "slug": "google-shopping-sospeso-italia",
    "title": "Google Shopping sospeso in Italia: perché è successo e cosa fare adesso",
    "category": "google-ads",
    "image": "/images/google-shopping-sospeso-italia-featured.webp",
    "date": "2026-12-16",
    "excerpt": "I tuoi annunci con foto e prezzo sono spariti da Google proprio sotto Natale? Non è un problema del tuo account. È una decisione di Google. Vediamo perché e come limitare i danni.",
    "content": "",
    "sections": [
      {
        "type": "paragraph",
        "content": "Il 16 dicembre, a nove giorni da Natale, Google ha spento gli annunci Shopping in Italia. Quelli con la foto del prodotto, il prezzo e il nome del negozio che compaiono in cima ai risultati quando cerchi \"friggitrice ad aria\" o \"scarpe da trail uomo\"."
      },
      {
        "type": "paragraph",
        "content": "Se gestisci un e-commerce, probabilmente te ne sei accorto dalla spesa: le campagne Shopping verso l'Italia si sono fermate quasi di colpo. E la prima reazione è controllare se hai sbagliato qualcosa nel feed, se il Merchant Center è sospeso, se è scaduta la carta."
      },
      {
        "type": "paragraph",
        "content": "No. Il tuo account non c'entra. È una decisione di Google, presa per ragioni legali, e vale per tutti."
      },
      {
        "type": "paragraph",
        "content": "In questo articolo ti spiego cosa è successo esattamente, perché Google lo ha fatto, cosa succede alle tue Performance Max e alle campagne sulla Rete di ricerca, e soprattutto cosa puoi fare per non buttare via le ultime settimane dell'anno."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Cosa è successo esattamente?"
      },
      {
        "type": "paragraph",
        "content": "Google ha pubblicato un avviso nel Centro assistenza di Google Ads e lo ha mandato via email agli inserzionisti. In buona sostanza dice questo: in risposta a una richiesta di ingiunzione provvisoria sugli annunci Shopping, entro la mattina del 16 dicembre 2026 rimuove temporaneamente dall'Italia tre tipi di annunci."
      },
      {
        "type": "list",
        "items": [
          "Annunci Shopping dei commercianti: quelli che crei tu con una campagna Shopping o una Performance Max collegata al feed.",
          "Annunci Shopping dei CSS: quelli pubblicati tramite i servizi di shopping comparativo (in Italia per comparire nello Shopping devi passare da un CSS, anche se spesso è quello di Google e nemmeno lo sai).",
          "Annunci di inventario locale: quelli che mostrano un prodotto disponibile nel negozio fisico vicino a chi cerca."
        ]
      },
      {
        "type": "paragraph",
        "content": "Le superfici coinvolte sono tre: la Ricerca Google, Google Immagini e Google Lens. E il blocco riguarda chi cerca dall'Italia, non dove ha sede il negozio. Se sei un e-commerce calabrese che vende anche in Germania, i tuoi annunci Shopping in Germania continuano a girare. Se sei un negozio tedesco che vende in Italia, in Italia non li vedi più."
      },
      {
        "type": "paragraph",
        "content": "Secondo Google non cambia niente per:"
      },
      {
        "type": "list",
        "items": [
          "le schede gratuite dei prodotti nella Ricerca (le cosiddette free listings);",
          "gli annunci Shopping rivolti a tutti gli altri paesi, europei e non;",
          "gli annunci testuali sulla Rete di ricerca, YouTube e Display."
        ]
      },
      {
        "type": "paragraph",
        "content": "Quanto dura? Google parla di rimozione \"temporanea\" ma non ha dato una data di fine. L'unica indicazione è che a gennaio 2027 arriverà una nuova esperienza Shopping per tutto lo Spazio economico europeo, Italia compresa. Su quando torneranno gli annunci in Italia, invece, silenzio."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Perché Google ha spento lo Shopping in Italia?"
      },
      {
        "type": "paragraph",
        "content": "La risposta ufficiale sta tutta in una frase: \"in risposta a una richiesta di ingiunzione provvisoria\". Un'ingiunzione provvisoria (o provvedimento cautelare) è una misura che un giudice può prendere in via urgente, prima della sentenza, per evitare che un danno continui mentre la causa va avanti."
      },
      {
        "type": "paragraph",
        "content": "Google non ha detto chi ha presentato la richiesta, a quale tribunale, né se un giudice abbia già deciso qualcosa. Quindi tutto quello che leggi in giro sul \"chi\" è un'ipotesi. Te lo dico subito, così sai quanto pesare il resto di questa sezione."
      },
      {
        "type": "paragraph",
        "content": "Quello che si può fare è mettere in fila il contesto, che è pubblico e va avanti da quindici anni."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "La vecchia storia dell'autopreferenza"
      },
      {
        "type": "paragraph",
        "content": "Nel 2017 la Commissione europea ha multato Google per 2,42 miliardi di euro. L'accusa: favorire il proprio servizio di confronto prezzi (Google Shopping) nei risultati di ricerca, a scapito dei comparatori concorrenti. In gergo si chiama autopreferenza: sei l'arbitro della partita e intanto giochi in una delle due squadre. A settembre 2024 la Corte di giustizia dell'Unione europea ha confermato la multa in via definitiva."
      },
      {
        "type": "paragraph",
        "content": "Da quella decisione nascono due conseguenze che ci riguardano."
      },
      {
        "type": "list",
        "items": [
          "Il sistema dei CSS: per rispondere all'Antitrust, Google ha aperto lo spazio Shopping ai comparatori di terze parti. È il motivo per cui in Europa i tuoi annunci passano da un CSS.",
          "Le cause per i danni: con la multa confermata, i comparatori che si sentono danneggiati possono chiedere un risarcimento davanti ai tribunali nazionali. E lo stanno facendo. In Svezia, a luglio 2026, un tribunale ha dato ragione a PriceRunner. In Italia, dal maggio 2025, c'è la causa da 2,97 miliardi di euro di 7Pixel (Trovaprezzi.it) davanti al Tribunale di Milano, per il periodo 2010-2017."
        ]
      },
      {
        "type": "paragraph",
        "content": "Attenzione: molti articoli collegano la sospensione a quest'ultima causa, ma al momento non ci sono elementi ufficiali per farlo. È un'ipotesi plausibile, niente di più."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Il Digital Markets Act"
      },
      {
        "type": "paragraph",
        "content": "C'è poi un secondo fronte, più recente. Il Digital Markets Act (DMA) è il regolamento europeo che impone alle grandi piattaforme di non favorire i propri servizi. Nel 2026 la Commissione ha contestato di nuovo a Google l'autopreferenza nella Ricerca, e un gruppo di comparatori ha protestato contro un nuovo box Shopping che Google stava preparando."
      },
      {
        "type": "paragraph",
        "content": "La \"nuova esperienza Shopping per lo SEE\" annunciata per gennaio 2027 sembra la risposta a questo fronte. Ma Google non ha chiarito se e quanto sia collegata alla vicenda italiana."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "Perché spegnere tutto invece di aspettare?"
      },
      {
        "type": "paragraph",
        "content": "Qui entro nel campo delle ipotesi, e te lo segnalo. Se un giudice può ordinare di fermare gli annunci Shopping, per Google è più prudente toglierli prima, in modo controllato, che rischiare penali o un ordine eseguito da un giorno all'altro. Farlo a dicembre fa male a tutti, ma soprattutto agli inserzionisti. Google lo sa: nell'email scrive che la decisione \"non è stata presa alla leggera\". Magra consolazione, lo so."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Ma la Performance Max resta attiva?"
      },
      {
        "type": "paragraph",
        "content": "Sì, ma non come prima. Ed è qui che molti si stanno facendo un'idea sbagliata."
      },
      {
        "type": "paragraph",
        "content": "La Performance Max (PMax) non viene spenta: la campagna resta attiva e può continuare a spendere. Però perde proprio i posizionamenti Shopping su Ricerca, Immagini e Lens in Italia, che per un e-commerce sono quasi sempre la fetta più grossa. Quanto resta dipende da come l'hai costruita."
      },
      {
        "type": "list",
        "items": [
          "PMax con il solo feed: se la tua PMax ha i prodotti ma nessun asset (niente titoli, descrizioni, immagini o video), secondo Google non può comparire negli annunci testuali di Ricerca, su YouTube o su Discover. In pratica in Italia resta con pochissimo spazio. Di fatto è quasi ferma.",
          "PMax con tutti gli asset: se hai caricato titoli, descrizioni, immagini e video, Google sposta in automatico la spesa su annunci testuali di Ricerca, YouTube, Discover, Gmail e Display. Google stesso avverte che nel breve periodo CPC e ROAS dovranno \"ricalibrarsi\", cioè per qualche settimana i numeri balleranno."
        ]
      },
      {
        "type": "paragraph",
        "content": "Le campagne sulla Rete di ricerca non sono toccate: gli annunci testuali continuano a girare come prima. Anzi, con lo Shopping fuori dai piedi, è probabile che ricevano più impressioni e più concorrenza nelle prime posizioni."
      },
      {
        "type": "paragraph",
        "content": "Le campagne Shopping standard verso l'Italia, invece, perdono quasi tutto lo spazio. Se puntano anche ad altri paesi, lì continuano."
      },
      {
        "type": "paragraph",
        "content": "Immagina il mercatino di Natale in piazza: da un giorno all'altro un'ordinanza fa togliere tutte le bancarelle. I negozi sul corso restano aperti, la merce è la stessa, i clienti pure. Ma chi passa non vede più i prodotti esposti in bella vista con il cartellino del prezzo. Per farli entrare servono insegne, vetrine, qualcuno sulla porta. Ecco, la Search, gli asset della PMax e i canali fuori da Google sono le tue insegne."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Come rimediare alla chiusura di Google Shopping?"
      },
      {
        "type": "paragraph",
        "content": "Non puoi riaccendere lo Shopping in Italia. Puoi però spostare la domanda su canali che funzionano ancora. Ti propongo un ordine di lavoro, dal più urgente al meno urgente."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "1. Guarda dove stavi spendendo"
      },
      {
        "type": "paragraph",
        "content": "Prima di toccare qualsiasi cosa, capisci quanto pesava lo Shopping. In Google Ads apri la campagna → \"Approfondimenti e report\" → il report delle località, e guarda la riga dell'Italia. Per le PMax usa il report \"Canali\", che mostra la spesa per Ricerca, Shopping, YouTube, Display e così via."
      },
      {
        "type": "paragraph",
        "content": "Se lo Shopping valeva il 10% del fatturato da Google, hai un problema gestibile. Se valeva il 60%, devi muoverti oggi."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "2. Completa gli asset della Performance Max"
      },
      {
        "type": "paragraph",
        "content": "È la cosa più veloce che puoi fare e quella con l'effetto più immediato. Se hai PMax con il solo feed, aggiungi gli asset: fino a 15 titoli brevi (30 caratteri), fino a 5 titoli lunghi e 5 descrizioni (90 caratteri), immagini in tutti i formati e almeno un video. Senza video Google ne genera uno in automatico, e di solito si vede."
      },
      {
        "type": "paragraph",
        "content": "Scrivi testi che dicano da soli cosa vendi, perché possono comparire accanto a un video su YouTube o in Gmail, senza la foto del prodotto a fare il lavoro. \"Spedizione gratuita\" da solo non dice niente. \"Olio extravergine calabrese, spedito in 48 ore\" sì."
      },
      {
        "type": "paragraph",
        "content": "Poi, come suggerisce Google stesso, allenta per qualche settimana il ROAS target. Se lo lasci com'è su una campagna che ha appena perso il suo canale migliore, rischi che smetta di spendere del tutto."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "3. Rafforza le campagne sulla Rete di ricerca"
      },
      {
        "type": "paragraph",
        "content": "Lo spazio lasciato libero dallo Shopping va a finire, in buona parte, sugli annunci testuali. Se non ci sei, ci saranno i tuoi concorrenti."
      },
      {
        "type": "list",
        "items": [
          "Usa i termini di ricerca dello Shopping: nel report dei termini di ricerca delle tue campagne Shopping e PMax trovi le query che portavano vendite. Sono le tue keyword di partenza, già testate.",
          "Crea campagne per categoria o prodotto di punta: non serve rifare tutto il catalogo. Parti dalle linee che rendevano di più su Shopping.",
          "Corrispondenza a frase ed esatta: se l'account è piccolo, evita la generica. Ti serve controllo, non esplorazione.",
          "Recupera un po' di \"vetrina\": aggiungi gli asset immagine (le immagini negli annunci di ricerca), gli asset prezzo e gli asset promozione. Non è lo Shopping, ma è il modo più vicino per mostrare foto e prezzo in un annuncio testuale."
        ]
      },
      {
        "type": "paragraph",
        "content": "Se devi creare le campagne da zero, ho spiegato come strutturarle oggi nell'articolo su [SKAG e STAG nelle campagne Google Ads](/google-ads/skag-vs-stag-levoluzione-della-struttura-delle-campagne-google-ads-e-perche-non-puoi-piu-ignorarla/)."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "4. Sposta il feed su YouTube e Demand Gen"
      },
      {
        "type": "paragraph",
        "content": "Le campagne basate sul feed continuano a funzionare su YouTube e Display. Una campagna Demand Gen collegata al Merchant Center mostra i tuoi prodotti su YouTube, Discover e Gmail. Non intercetta chi sta cercando quel prodotto adesso, ma raggiunge chi ha visitato il sito o chi somiglia ai tuoi clienti. Per il remarketing di fine anno è un'ottima alternativa."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "5. Non cancellare le campagne Shopping"
      },
      {
        "type": "paragraph",
        "content": "Lasciale come sono. Non spendono in Italia, quindi non ti costano niente, e quando Google riattiverà gli annunci ripartiranno con lo storico e le impostazioni che conosci. Se le cancelli, ricominci da zero proprio quando tutti gli altri ripartono avvantaggiati."
      },
      {
        "type": "paragraph",
        "content": "Allo stesso modo, tieni il feed del Merchant Center aggiornato: prezzi, disponibilità, promozioni. Le schede gratuite, secondo Google, restano attive, e il feed serve comunque a PMax, Demand Gen e al ritorno dello Shopping."
      },
      {
        "type": "heading",
        "level": 3,
        "content": "6. Guarda fuori da Google"
      },
      {
        "type": "paragraph",
        "content": "Non mettere tutte le uova nello stesso paniere è un consiglio banale finché il paniere non cade. Ora è caduto."
      },
      {
        "type": "list",
        "items": [
          "Microsoft Advertising: le campagne Shopping su Bing in Italia non sono toccate. Il volume è molto più basso di Google, ma puoi importare le campagne da Google Ads in pochi minuti.",
          "Meta Ads con il catalogo: le inserzioni con catalogo (Advantage+ catalogo) mostrano i tuoi prodotti a chi ha visitato il sito o a pubblici nuovi. Se hai già il catalogo collegato, alza il budget di quelle campagne. Se non sai da dove partire, qui trovi come funzionano le [DPA per le Meta Ads](/meta-ads/dpa-per-le-meta-ads/).",
          "Email e SMS: la tua lista clienti non dipende da nessun tribunale. Per le ultime spedizioni utili prima di Natale e per i saldi di gennaio, è il canale più economico che hai."
        ]
      },
      {
        "type": "heading",
        "level": 3,
        "content": "7. Segnati la data, per non impazzire coi numeri"
      },
      {
        "type": "paragraph",
        "content": "Metti una nota in Google Ads e in GA4 con la data del 16 dicembre 2026. Fra un anno, quando confronterai dicembre 2027 con dicembre 2026, ti servirà ricordare perché c'è quel buco."
      },
      {
        "type": "paragraph",
        "content": "E nelle prossime settimane non guardare solo il ROAS dentro Google Ads: guarda il fatturato totale del sito diviso per la spesa pubblicitaria totale (il MER). Una parte delle vendite che prima passavano dallo Shopping arriverà comunque, dalla Search, dall'organico o dal diretto. Se guardi una campagna alla volta, rischi di spegnere la cosa sbagliata."
      },
      {
        "type": "heading",
        "level": 2,
        "content": "Quanto durerà la sospensione?"
      },
      {
        "type": "paragraph",
        "content": "Dipende. E non lo dico per non sbilanciarmi: oggi nessuno lo sa, nemmeno chi scrive che \"tornerà a gennaio\"."
      },
      {
        "type": "paragraph",
        "content": "Gli scenari realistici sono tre:"
      },
      {
        "type": "list",
        "items": [
          "Ritorno con la nuova esperienza SEE di gennaio 2027: è quello che Google lascia intendere, ma senza promesse. Se gli annunci tornano in una forma nuova, potrebbero cambiare anche le regole per i CSS e per le PMax.",
          "Sospensione più lunga: se il giudice decide di mantenere il blocco fino al termine della causa, o se la nuova esperienza tarda. In quel caso le misure di questo articolo diventano la tua strategia, non un tampone.",
          "Ritorno rapido: se la richiesta di ingiunzione viene respinta. Possibile, ma non ci farei affidamento per pianificare gennaio."
        ]
      },
      {
        "type": "paragraph",
        "content": "Il mio consiglio è di comportarti come se lo Shopping non tornasse prima di febbraio. Se torna prima, meglio: avrai una Search più solida e PMax più complete di prima."
      },
      {
        "type": "paragraph",
        "content": "Torna in mente il mercatino in piazza: le bancarelle prima o poi rientreranno. Ma i negozi che nel frattempo hanno sistemato l'insegna, quando la piazza si riempirà di nuovo, si troveranno con un cliente in più."
      }
    ]
  },
];

export function getAllPosts(): Post[] {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(category: string, slug: string): Post | undefined {
  return posts.find(post => post.slug === slug && post.category === category);
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter(post => post.category === category);
}

export function getPostsBySubcategory(subcategory: string): Post[] {
  return posts
    .filter(post => post.subcategory === subcategory)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllCategories(): string[] {
  return Object.keys(categoryMeta);
}
