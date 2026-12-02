'use client';

import Link from 'next/link';
import { useState } from 'react';

// Zone di intervento: ogni regione apre a destra il sottomenu con le sue città.
// Per una nuova città o regione basta aggiungerla qui (il menu mobile resta a parte, più in basso).
const zoneRegions: { label: string; href: string; cities: { label: string; href: string }[] }[] = [
  {
    label: 'SEO in Calabria',
    href: '/consulenza-seo-in-calabria',
    cities: [
      { label: 'SEO a Catanzaro', href: '/consulenza-seo-a-catanzaro' },
      { label: 'SEO a Cosenza', href: '/consulenza-seo-a-cosenza' },
      { label: 'SEO a Crotone', href: '/consulenza-seo-a-crotone' },
      { label: 'SEO a Reggio Calabria', href: '/consulenza-seo-a-reggio-calabria' },
      { label: 'SEO a Vibo Valentia', href: '/consulenza-seo-a-vibo-valentia' },
    ],
  },
  { label: 'SEO in Basilicata', href: '/consulenza-seo-in-basilicata', cities: [] },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [zonesOpen, setZonesOpen] = useState(false);
  const [seoSubOpen, setSeoSubOpen] = useState(false);
  const [openRegion, setOpenRegion] = useState<string | null>(null);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center ml-8">
            <img src="/logo-perseo-orizzontale.png" alt="Perseo" className="h-14" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/chi-sono" className="text-gray-700 hover:text-purple-600 transition">
              Chi è Perseo?
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="text-gray-700 hover:text-purple-600 transition flex items-center"
              >
                Servizi Digital Marketing
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {servicesOpen && (
                <div className="absolute left-0 mt-0 pt-2 w-64">
                  <div className="bg-white shadow-lg rounded-lg py-2">

                    {/* Consulente SEO — with nested sub-dropdown */}
                    <div
                      className="relative"
                      onMouseEnter={() => setSeoSubOpen(true)}
                      onMouseLeave={() => setSeoSubOpen(false)}
                    >
                      <Link
                        href="/consulente-seo"
                        className="flex items-center justify-between px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                      >
                        Consulente SEO
                        <svg className="w-3 h-3 ml-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>

                      {seoSubOpen && (
                        <div className="absolute left-full top-0 ml-1 w-56 bg-white shadow-lg rounded-lg py-2">
                          <Link href="/consulente-seo/seo-concessionarie" className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                            SEO concessionarie
                          </Link>
                          <Link href="/consulente-seo/seo-negozi-di-arredamento" className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                            SEO negozi arredamento
                          </Link>
                          <Link href="/consulente-seo/seo-farmacie" className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                            SEO farmacie
                          </Link>
                          <Link href="/consulente-seo/seo-banche-e-finanza" className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                            SEO banche e finanza
                          </Link>
                          <Link href="/consulente-seo/seo-studi-legali" className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                            SEO studi legali
                          </Link>
                          <Link href="/consulente-seo/seo-assicurazioni" className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                            SEO assicurazioni
                          </Link>
                        </div>
                      )}
                    </div>

                    <Link href="/google-ads-specialist" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600">
                      Google Ads specialist
                    </Link>
                    <Link href="/meta-ads-specialist" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600">
                      Meta Ads Specialist
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/risultati" className="text-gray-700 hover:text-purple-600 transition">
              I miei risultati
            </Link>

            {/* Zone di intervento Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setZonesOpen(true)}
              onMouseLeave={() => setZonesOpen(false)}
            >
              <button className="text-gray-700 hover:text-purple-600 transition flex items-center">
                Zone di intervento
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {zonesOpen && (
                <div className="absolute left-0 mt-0 pt-2 w-56">
                  <div className="bg-white shadow-lg rounded-lg py-2">
                    {zoneRegions.map((region) => (
                      <div
                        key={region.href}
                        className="relative"
                        onMouseEnter={() => setOpenRegion(region.href)}
                        onMouseLeave={() => setOpenRegion(null)}
                      >
                        {/* Il sottomenu si apre a sinistra: "Zone di intervento" è vicino al bordo destro */}
                        <Link
                          href={region.href}
                          className="flex items-center px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                        >
                          {region.cities.length > 0 ? (
                            <svg className="w-3 h-3 mr-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                          ) : (
                            <span className="w-3 mr-2" />
                          )}
                          {region.label}
                        </Link>

                        {region.cities.length > 0 && openRegion === region.href && (
                          <div className="absolute right-full top-0 pr-1 w-60">
                            <div className="bg-white shadow-lg rounded-lg py-2">
                              {region.cities.map((city) => (
                                <Link key={city.href} href={city.href} className="block px-4 py-2 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-600">
                                  {city.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/blog" className="text-gray-700 hover:text-purple-600 transition">
              Blog
            </Link>

            <Link href="/contatti" className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition">
              Contatti
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <Link href="/chi-sono" className="block py-2 text-gray-700">
              Chi è Perseo?
            </Link>
            <Link href="/consulente-seo" className="block py-2 text-gray-700">
              Consulente SEO
            </Link>
            <Link href="/google-ads-specialist" className="block py-2 text-gray-700">
              Google Ads specialist
            </Link>
            <Link href="/meta-ads-specialist" className="block py-2 text-gray-700">
              Meta Ads Specialist
            </Link>
            <Link href="/risultati" className="block py-2 text-gray-700">
              I miei risultati
            </Link>
            <Link href="/consulenza-seo-in-calabria" className="block py-2 pl-4 text-gray-700">
              Zone di intervento
            </Link>
            <Link href="/consulenza-seo-in-calabria" className="block py-2 pl-8 text-sm text-gray-600">
              SEO in Calabria
            </Link>
            <Link href="/consulenza-seo-a-catanzaro" className="block py-2 pl-12 text-sm text-gray-600">
              SEO a Catanzaro
            </Link>
            <Link href="/consulenza-seo-a-cosenza" className="block py-2 pl-12 text-sm text-gray-600">
              SEO a Cosenza
            </Link>
            <Link href="/consulenza-seo-a-crotone" className="block py-2 pl-12 text-sm text-gray-600">
              SEO a Crotone
            </Link>
            <Link href="/consulenza-seo-a-reggio-calabria" className="block py-2 pl-12 text-sm text-gray-600">
              SEO a Reggio Calabria
            </Link>
            <Link href="/consulenza-seo-a-vibo-valentia" className="block py-2 pl-12 text-sm text-gray-600">
              SEO a Vibo Valentia
            </Link>
            <Link href="/consulenza-seo-in-basilicata" className="block py-2 pl-8 text-sm text-gray-600">
              SEO in Basilicata
            </Link>
            <Link href="/blog" className="block py-2 text-gray-700">
              Blog
            </Link>
            <Link href="/contatti" className="block py-2 text-gray-700">
              Contatti
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
