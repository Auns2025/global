import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { getCountries, getCountryCallingCode, parsePhoneNumberFromString } from 'libphonenumber-js';

const PRIORITY_COUNTRIES = ['AE', 'PK', 'IN', 'GB', 'SA', 'US', 'CA', 'AU', 'SG', 'DE'];

function getFlagEmoji(iso) {
  if (!iso || iso.length !== 2) return '🌐';
  return String.fromCodePoint(
    ...iso
      .toUpperCase()
      .split('')
      .map((c) => 127397 + c.charCodeAt(0))
  );
}

const REGION_NAMES =
  typeof Intl !== 'undefined' && Intl.DisplayNames
    ? new Intl.DisplayNames(['en'], { type: 'region' })
    : null;

function buildCountryList() {
  const all = getCountries().map((iso) => {
    let name = iso;
    try {
      name = REGION_NAMES?.of(iso) || iso;
    } catch {
      name = iso;
    }
    return {
      iso,
      name,
      dialCode: `+${getCountryCallingCode(iso)}`,
      flag: getFlagEmoji(iso),
    };
  });

  all.sort((a, b) => {
    const ai = PRIORITY_COUNTRIES.indexOf(a.iso);
    const bi = PRIORITY_COUNTRIES.indexOf(b.iso);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return a.name.localeCompare(b.name);
  });

  return all;
}

const COUNTRY_LIST = buildCountryList();

export default function InternationalPhoneInput({
  value = '',
  defaultCountry = 'AE',
  onChange,
  onBlur,
  hasError = false,
  placeholder = '50 123 4567',
  className = '',
}) {
  const [selectedIso, setSelectedIso] = useState(defaultCountry);
  const [localInput, setLocalInput] = useState(value);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const wrapRef = useRef(null);

  useEffect(() => {
    if (value === '') setLocalInput('');
  }, [value]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const selectedCountry = useMemo(
    () => COUNTRY_LIST.find((c) => c.iso === selectedIso) || COUNTRY_LIST[0],
    [selectedIso]
  );

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return COUNTRY_LIST;
    return COUNTRY_LIST.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.dialCode.includes(q)
    );
  }, [search]);

  const emitParsed = (rawText, isoOverride = selectedIso) => {
    const trimmed = rawText.trim();
    const countryObj = COUNTRY_LIST.find((c) => c.iso === isoOverride) || COUNTRY_LIST[0];

    // If user typed full international number starting with + or 00, parse without forcing default
    const normalizedForParse = trimmed.startsWith('00') ? `+${trimmed.slice(2)}` : trimmed;
    const parsed = normalizedForParse.startsWith('+')
      ? parsePhoneNumberFromString(normalizedForParse)
      : parsePhoneNumberFromString(normalizedForParse, isoOverride);

    if (parsed && parsed.country && parsed.country !== isoOverride) {
      setSelectedIso(parsed.country);
    }

    const detectedIso = parsed?.country || countryObj.iso;
    const detectedCountry = COUNTRY_LIST.find((c) => c.iso === detectedIso) || countryObj;
    const digitsOnly = trimmed.replace(/\D/g, '');
    const isValid = parsed ? parsed.isValid() : digitsOnly.length >= 7 && digitsOnly.length <= 15;
    const e164 = parsed ? parsed.number : trimmed.startsWith('+') ? `+${digitsOnly}` : `${detectedCountry.dialCode}${digitsOnly.replace(/^0+/, '')}`;

    onChange?.({
      raw: rawText,
      e164,
      valid: isValid,
      isoCode: detectedCountry.iso,
      countryName: detectedCountry.name,
      dialCode: detectedCountry.dialCode,
      flag: detectedCountry.flag,
    });
  };

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div
        className={`flex items-stretch rounded-xl border bg-white transition-colors ${
          hasError
            ? 'border-red-500 ring-1 ring-red-500/20'
            : 'border-[#E5E2DC] focus-within:border-[#E26D22]'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1.5 px-3 py-2.5 border-r border-[#E5E2DC] text-[13px] font-semibold text-[#111111] hover:bg-[#FAF9F6] rounded-l-xl shrink-0 cursor-pointer"
          aria-label="Select country code"
        >
          <span className="text-[16px] leading-none">{selectedCountry.flag}</span>
          <span>{selectedCountry.dialCode}</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#626262]" />
        </button>

        <input
          type="tel"
          value={localInput}
          onChange={(e) => {
            const v = e.target.value;
            setLocalInput(v);
            emitParsed(v);
          }}
          onBlur={onBlur}
          placeholder={placeholder}
          className="w-full px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#8E8E93] bg-transparent outline-none rounded-r-xl"
        />
      </div>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 z-50 rounded-xl border border-[#E5E2DC] bg-white shadow-xl overflow-hidden">
          <div className="p-2 border-b border-[#F0EDE6] flex items-center gap-2">
            <Search className="w-3.5 h-3.5 text-[#71717A]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search country or +code..."
              className="w-full text-[12.5px] outline-none bg-transparent text-[#111111]"
              autoFocus
            />
          </div>
          <div className="max-h-56 overflow-y-auto divide-y divide-[#F7F5F0]">
            {filteredCountries.map((c) => (
              <button
                key={c.iso}
                type="button"
                onClick={() => {
                  setSelectedIso(c.iso);
                  setOpen(false);
                  setSearch('');
                  emitParsed(localInput, c.iso);
                }}
                className={`w-full px-3 py-2 text-left text-[12.5px] flex items-center justify-between hover:bg-[#FAF9F6] cursor-pointer ${
                  c.iso === selectedIso ? 'bg-[#FFF0E5] font-bold text-[#E26D22]' : 'text-[#111111]'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span className="text-[15px]">{c.flag}</span>
                  <span className="truncate">{c.name}</span>
                </span>
                <span className="font-mono text-[11.5px] text-[#626262] shrink-0 ml-2">
                  {c.dialCode}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
