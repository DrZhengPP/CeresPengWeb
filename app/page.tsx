'use client';

import Image from 'next/image';
import MapComponent from '@/components/Map';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useRef, useEffect, type ReactNode } from 'react';

const VEGETATION_GRADIENT = 'linear-gradient(to right, #ff0000, #ff8800, #ffff00, #90ee90, #006400)';
const WATER_GRADIENT = 'linear-gradient(to right, rgba(0,0,0,0), #ffff00, #add8e6, #0000ff)';

export default function Home() {
  const { t } = useLanguage();

  // Build translated product descriptions
  const NDVI_DESCRIPTION: ReactNode = (
    <>
      <strong>{t.products.ndvi.title}</strong> ({t.products.ndvi.abbrev}) {t.products.ndvi.body}
    </>
  );

  const GNDVI_DESCRIPTION: ReactNode = (
    <>
      <strong>{t.products.gndvi.title}</strong> ({t.products.gndvi.abbrev}) {t.products.gndvi.body}
    </>
  );

  const NDRE_DESCRIPTION: ReactNode = (
    <>
      <strong>{t.products.ndre.title}</strong> ({t.products.ndre.abbrev}) {t.products.ndre.body}
    </>
  );

  const NDMI_DESCRIPTION: ReactNode = (
    <>
      <strong>{t.products.ndmi.title}</strong> ({t.products.ndmi.abbrev}) {t.products.ndmi.body}
    </>
  );

  const CHANGE_DESCRIPTION: ReactNode = (
    <>
      <strong>{t.products.change.title}</strong> {t.products.change.body1}{' '}
      <strong>{t.products.change.warning}</strong>{' '}
      {t.products.change.body2}
    </>
  );

  const PRODUCT_DESCRIPTIONS: Record<string, ReactNode> = {
    NDVI:        NDVI_DESCRIPTION,
    NDVI_norm:   NDVI_DESCRIPTION,
    GNDVI:       GNDVI_DESCRIPTION,
    GNDVI_norm:  GNDVI_DESCRIPTION,
    NDRE:        NDRE_DESCRIPTION,
    NDRE_norm:   NDRE_DESCRIPTION,
    NDMI:        NDMI_DESCRIPTION,
    NDMI_norm:   NDMI_DESCRIPTION,
    Change:      CHANGE_DESCRIPTION,
  };

  const PRODUCT_COLORBARS: Record<string, { gradient: string; labels: string[] }> = {
    NDVI:       { gradient: VEGETATION_GRADIENT, labels: [t.sidebar.colorbar.low, t.sidebar.colorbar.high] },
    NDVI_norm:  { gradient: VEGETATION_GRADIENT, labels: [t.sidebar.colorbar.low, t.sidebar.colorbar.high] },
    GNDVI:      { gradient: VEGETATION_GRADIENT, labels: [t.sidebar.colorbar.low, t.sidebar.colorbar.high] },
    GNDVI_norm: { gradient: VEGETATION_GRADIENT, labels: [t.sidebar.colorbar.low, t.sidebar.colorbar.high] },
    NDRE:       { gradient: VEGETATION_GRADIENT, labels: [t.sidebar.colorbar.low, t.sidebar.colorbar.high] },
    NDRE_norm:  { gradient: VEGETATION_GRADIENT, labels: [t.sidebar.colorbar.low, t.sidebar.colorbar.high] },
    NDMI:       { gradient: WATER_GRADIENT,      labels: [t.sidebar.colorbar.dry, t.sidebar.colorbar.wet] },
    NDMI_norm:  { gradient: WATER_GRADIENT,      labels: [t.sidebar.colorbar.dry, t.sidebar.colorbar.wet] },
  };

  const [isMenuOpen, setIsMenuOpen] = useState(true);

  // Ceres Partners (client column)
  const [partners, setPartners] = useState<string[]>([]);
  const [selectedPartner, setSelectedPartner] = useState<string>('');
  const [searchText, setSearchText] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Farm (name column)
  const [farms, setFarms] = useState<string[]>([]);
  const [selectedFarm, setSelectedFarm] = useState<string>('');
  const [farmSearchText, setFarmSearchText] = useState('');
  const [isFarmDropdownOpen, setIsFarmDropdownOpen] = useState(false);
  const farmDropdownRef = useRef<HTMLDivElement>(null);

  // Date
  const [dates, setDates] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [dateSearchText, setDateSearchText] = useState('');
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const dateDropdownRef = useRef<HTMLDivElement>(null);

  // Scientific View (product)
  const [products, setProducts] = useState<string[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<string>('');
  const productDropdownRef = useRef<HTMLDivElement>(null);

  // Load partners (distinct client values)
  useEffect(() => {
    fetch('/api/clients')
      .then((res) => res.json())
      .then((data: string[]) => setPartners(data))
      .catch((err) => console.error('Failed to load partners:', err));
  }, []);

  // Load farms when partner changes
  useEffect(() => {
    if (!selectedPartner) {
      setFarms([]);
      setSelectedFarm('');
      setFarmSearchText('');
      setDates([]);
      setSelectedDate('');
      setDateSearchText('');
      setProducts([]);
      setSelectedProduct('');
      window.dispatchEvent(new CustomEvent('loadPartner', { detail: '' }));
      window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
      return;
    }
    fetch(`/api/farms/${encodeURIComponent(selectedPartner)}`)
      .then((res) => res.json())
      .then((data: string[]) => setFarms(data))
      .catch((err) => console.error('Failed to load farms:', err));
  }, [selectedPartner]);

  // Load dates when both partner and farm are selected
  useEffect(() => {
    if (!selectedPartner || !selectedFarm) {
      setDates([]);
      setSelectedDate('');
      setDateSearchText('');
      setProducts([]);
      setSelectedProduct('');
      window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
      return;
    }
    fetch(`/api/dates/${encodeURIComponent(selectedPartner)}/${encodeURIComponent(selectedFarm)}`)
      .then((res) => res.json())
      .then((data: string[]) => setDates(data))
      .catch((err) => console.error('Failed to load dates:', err));
  }, [selectedPartner, selectedFarm]);

  // Load products when partner, farm, and date are all selected
  useEffect(() => {
    if (!selectedPartner || !selectedFarm || !selectedDate) {
      setProducts([]);
      setSelectedProduct('');
      window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
      return;
    }
    fetch(
      `/api/products/${encodeURIComponent(selectedPartner)}` +
        `/${encodeURIComponent(selectedFarm)}` +
        `/${encodeURIComponent(selectedDate)}`
    )
      .then((res) => res.json())
      .then((data: string[]) => setProducts(data))
      .catch((err) => console.error('Failed to load products:', err));
  }, [selectedPartner, selectedFarm, selectedDate]);

  const filteredPartners = partners.filter((p) =>
    p.toLowerCase().includes(searchText.toLowerCase())
  );

  const filteredFarms = farms.filter((f) =>
    f.toLowerCase().includes(farmSearchText.toLowerCase())
  );

  const filteredDates = dates.filter((d) =>
    d.toLowerCase().includes(dateSearchText.toLowerCase())
  );

  const handlePartnerSelect = (partner: string) => {
    setSelectedPartner(partner);
    setSearchText(partner);
    setIsDropdownOpen(false);
    setSelectedFarm('');
    setFarmSearchText('');
    setSelectedDate('');
    setDateSearchText('');
    setSelectedProduct('');
    window.dispatchEvent(new CustomEvent('loadPartner', { detail: '' }));
    window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
  };

  const handlePartnerClear = () => {
    setSelectedPartner('');
    setSearchText('');
    setIsDropdownOpen(false);
    window.dispatchEvent(new CustomEvent('loadPartner', { detail: '' }));
    window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
  };

  const handleFarmSelect = (farm: string) => {
    setSelectedFarm(farm);
    setFarmSearchText(farm);
    setIsFarmDropdownOpen(false);
    setSelectedDate('');
    setDateSearchText('');
    setSelectedProduct('');
    window.dispatchEvent(new CustomEvent('loadPartner', { detail: farm }));
    window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
  };

  const handleFarmClear = () => {
    setSelectedFarm('');
    setFarmSearchText('');
    setIsFarmDropdownOpen(false);
    window.dispatchEvent(new CustomEvent('loadPartner', { detail: '' }));
    window.dispatchEvent(new CustomEvent('loadProduct', { detail: { partner: '', date: '', product: '' } }));
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (farmDropdownRef.current && !farmDropdownRef.current.contains(e.target as Node)) {
        setIsFarmDropdownOpen(false);
      }
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(e.target as Node)) {
        setIsDateDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col h-screen">
      <header className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-4">
          <Image
            src="/assets/logo.svg"
            alt={t.header.logoAlt}
            width={40}
            height={40}
            priority
          />
          <h1 className="text-2xl font-semibold">Vulcan CeresPeng</h1>
        </div>
        <LanguageSelector />
      </header>
      <main className="flex-1 relative flex overflow-hidden">
        {/* Sidebar Menu */}
        <div
          className={`bg-gray-800 text-white transition-all duration-300 ease-in-out flex flex-col h-full ${
            isMenuOpen ? 'w-64' : 'w-0'
          } overflow-hidden relative`}
        >
          <div className="p-4 min-w-[256px] overflow-y-auto pb-[220px]" style={{ height: '100%' }}>

            {/* Ceres Partners Searchable Dropdown */}
            <div className="mb-4" ref={dropdownRef}>
              <label className="block text-lg font-semibold mb-4">
                {t.sidebar.ceresPartner}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setIsDropdownOpen(true);
                    if (selectedPartner) {
                      setSelectedPartner('');
                      window.dispatchEvent(new CustomEvent('loadPartner', { detail: '' }));
                    }
                  }}
                  onFocus={() => setIsDropdownOpen(true)}
                  placeholder={t.sidebar.searchPartners}
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {searchText && (
                  <button
                    onClick={handlePartnerClear}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                    title={t.sidebar.clearSelection}
                  >
                    &times;
                  </button>
                )}
              </div>
              {isDropdownOpen && (
                <ul className="mt-1 bg-gray-700 border border-gray-600 rounded max-h-48 overflow-y-auto">
                  {filteredPartners.length > 0 ? (
                    filteredPartners.map((partner) => (
                      <li
                        key={partner}
                        onClick={() => handlePartnerSelect(partner)}
                        className={`px-3 py-2 cursor-pointer hover:bg-gray-600 ${
                          partner === selectedPartner ? 'bg-blue-600' : ''
                        }`}
                      >
                        {partner}
                      </li>
                    ))
                  ) : (
                    <li className="px-3 py-2 text-gray-400">{t.sidebar.noMatches}</li>
                  )}
                </ul>
              )}
            </div>

            {/* Farm Dropdown — shown after a partner is selected */}
            {selectedPartner && (
              <div className="mb-4" ref={farmDropdownRef}>
                <label className="block text-lg font-semibold mb-4">
                  {t.sidebar.farm}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={farmSearchText}
                    onChange={(e) => {
                      setFarmSearchText(e.target.value);
                      setIsFarmDropdownOpen(true);
                      if (selectedFarm) {
                        setSelectedFarm('');
                        window.dispatchEvent(new CustomEvent('loadPartner', { detail: '' }));
                      }
                    }}
                    onFocus={() => setIsFarmDropdownOpen(true)}
                    placeholder={t.sidebar.searchFarms}
                    className="w-full bg-gray-700 text-white border border-gray-600 rounded px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {farmSearchText && (
                    <button
                      onClick={handleFarmClear}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      title={t.sidebar.clearSelection}
                    >
                      &times;
                    </button>
                  )}
                </div>
                {isFarmDropdownOpen && (
                  <ul className="mt-1 bg-gray-700 border border-gray-600 rounded max-h-48 overflow-y-auto">
                    {filteredFarms.length > 0 ? (
                      filteredFarms.map((farm) => (
                        <li
                          key={farm}
                          onClick={() => handleFarmSelect(farm)}
                          className={`px-3 py-2 cursor-pointer hover:bg-gray-600 ${
                            farm === selectedFarm ? 'bg-blue-600' : ''
                          }`}
                        >
                          {farm}
                        </li>
                      ))
                    ) : (
                      <li className="px-3 py-2 text-gray-400">{t.sidebar.noFarms}</li>
                    )}
                  </ul>
                )}
              </div>
            )}

            {/* Dates Dropdown — shown after a farm is selected */}
            {selectedFarm && (
              <div className="mb-4" ref={dateDropdownRef}>
                <label className="block text-lg font-semibold mb-4">
                  {t.sidebar.date}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={dateSearchText}
                    onChange={(e) => {
                      setDateSearchText(e.target.value);
                      setIsDateDropdownOpen(true);
                      if (selectedDate) setSelectedDate('');
                    }}
                    onFocus={() => setIsDateDropdownOpen(true)}
                    placeholder={t.sidebar.searchDates}
                    className="w-full bg-gray-700 text-white border border-gray-600 rounded px-3 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {dateSearchText && (
                    <button
                      onClick={() => { setSelectedDate(''); setDateSearchText(''); setIsDateDropdownOpen(false); }}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      title={t.sidebar.clearSelection}
                    >
                      &times;
                    </button>
                  )}
                </div>
                {isDateDropdownOpen && (
                  <ul className="mt-1 bg-gray-700 border border-gray-600 rounded max-h-48 overflow-y-auto">
                    {filteredDates.length > 0 ? (
                      filteredDates.map((date) => (
                        <li
                          key={date}
                          onClick={() => { setSelectedDate(date); setDateSearchText(date); setIsDateDropdownOpen(false); }}
                          className={`px-3 py-2 cursor-pointer hover:bg-gray-600 ${
                            date === selectedDate ? 'bg-blue-600' : ''
                          }`}
                        >
                          {date}
                        </li>
                      ))
                    ) : (
                      <li className="px-3 py-2 text-gray-400">{t.sidebar.noDates}</li>
                    )}
                  </ul>
                )}
              </div>
            )}

            {/* Scientific View — shown after a date is selected */}
            {selectedDate && (
              <div className="mb-4" ref={productDropdownRef}>
                <label className="block text-lg font-semibold mb-4">
                  {t.sidebar.scientificView}
                </label>
                <ul className="bg-gray-700 border border-gray-600 rounded overflow-hidden">
                  {products.length > 0 ? (
                    products.map((product) => (
                      <li
                        key={product}
                        onClick={() => {
                          const next = product === selectedProduct ? '' : product;
                          setSelectedProduct(next);
                          window.dispatchEvent(new CustomEvent('loadProduct', {
                            detail: { partner: selectedFarm, date: selectedDate, product: next },
                          }));
                        }}
                        className={`px-3 py-2 cursor-pointer hover:bg-gray-600 ${
                          product === selectedProduct ? 'bg-blue-600' : ''
                        }`}
                      >
                        {product}
                      </li>
                    ))
                  ) : (
                    <li className="px-3 py-2 text-gray-400">{t.sidebar.noProducts}</li>
                  )}
                </ul>

                {/* Description + colorbar shown when a product is selected */}
                {selectedProduct && (
                  <div className="mt-3">
                    <p className="text-xs text-gray-300 leading-relaxed mb-2">
                      {PRODUCT_DESCRIPTIONS[selectedProduct] ?? t.sidebar.descriptiveText}
                    </p>
                    {PRODUCT_COLORBARS[selectedProduct] && (
                      <div>
                        <div
                          className="h-4 w-full rounded"
                          style={{ background: PRODUCT_COLORBARS[selectedProduct].gradient }}
                        />
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-gray-400">{PRODUCT_COLORBARS[selectedProduct].labels[0]}</span>
                          <span className="text-xs text-gray-400">{PRODUCT_COLORBARS[selectedProduct].labels[1]}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Contact section — pinned to bottom */}
          <div className="absolute bottom-10 left-0 right-0 p-4 border-t border-gray-700 bg-gray-800">
            <div className="flex justify-center mb-3">
              <Image
                src="/assets/PengPenganimated.png"
                alt={t.sidebar.drZhengAlt}
                width={120}
                height={120}
                className="rounded-full"
              />
            </div>
            <p className="text-sm text-gray-300 text-center leading-relaxed">
              {t.sidebar.contactText}{' '}
              <a
                href="mailto:pengpeng.zheng@vulcan-ai.com"
                className="text-blue-400 hover:text-blue-300 underline break-all"
              >
                pengpeng.zheng@vulcan-ai.com
              </a>
            </p>
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="absolute top-4 bg-white text-gray-700 px-3 py-3 rounded-md hover:bg-gray-100 transition-all z-10 shadow-lg border border-gray-300"
          style={{ left: isMenuOpen ? '264px' : '8px' }}
          title={isMenuOpen ? t.menu.close : t.menu.open}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {isMenuOpen ? (
              <>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </>
            ) : (
              <>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </>
            )}
          </svg>
        </button>

        {/* Map Container */}
        <div className="flex-1 relative" style={{ height: '100%', overflow: 'hidden' }}>
          <MapComponent />
        </div>
      </main>
    </div>
  );
}
