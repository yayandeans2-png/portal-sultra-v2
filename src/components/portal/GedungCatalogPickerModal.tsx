import React, { useMemo, useState } from 'react';
import { Building2, Check, Plus, Search, X } from 'lucide-react';
import { Jenjang } from '../../types/portal';
import { getGedungCatalogByJenjang } from '../../data/gedungRuangCatalog';

interface GedungCatalogPickerModalProps {
  open: boolean;
  jenjang: Jenjang;
  existingRoomNames: string[];
  onClose: () => void;
  onAddRooms: (roomNames: string[]) => void;
}

export const GedungCatalogPickerModal: React.FC<GedungCatalogPickerModalProps> = ({
  open,
  jenjang,
  existingRoomNames,
  onClose,
  onAddRooms,
}) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [customRoom, setCustomRoom] = useState('');

  const catalog = useMemo(() => getGedungCatalogByJenjang(jenjang), [jenjang]);

  const existingSet = useMemo(
    () => new Set(existingRoomNames.map((n) => n.trim().toLowerCase()).filter(Boolean)),
    [existingRoomNames]
  );

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog;
    return catalog
      .map((group) => {
        const groupMatch = group.namaGedung.toLowerCase().includes(q);
        const matchingRooms = groupMatch
          ? group.ruang
          : group.ruang.filter((r) => r.toLowerCase().includes(q));
        if (matchingRooms.length === 0) return null;
        return { ...group, ruang: matchingRooms };
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [catalog, query]);

  if (!open) return null;

  const toggleRoom = (roomName: string) => {
    if (existingSet.has(roomName.trim().toLowerCase())) return;
    setSelected((prev) =>
      prev.includes(roomName) ? prev.filter((item) => item !== roomName) : [...prev, roomName]
    );
  };

  const toggleGroupAll = (rooms: string[]) => {
    const selectable = rooms.filter((r) => !existingSet.has(r.trim().toLowerCase()));
    if (selectable.length === 0) return;
    const allChosen = selectable.every((r) => selectedSet.has(r));
    if (allChosen) {
      const toRemove = new Set(selectable);
      setSelected((prev) => prev.filter((item) => !toRemove.has(item)));
    } else {
      setSelected((prev) => {
        const next = new Set(prev);
        for (const r of selectable) next.add(r);
        return Array.from(next);
      });
    }
  };

  const handleAddCustom = () => {
    const clean = customRoom.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (existingSet.has(key) || selected.some((s) => s.trim().toLowerCase() === key)) {
      setCustomRoom('');
      return;
    }
    setSelected((prev) => [...prev, clean]);
    setCustomRoom('');
  };

  const handleConfirm = () => {
    const cleanCustom = customRoom.trim();
    const finalList = [...selected];
    if (
      cleanCustom &&
      !existingSet.has(cleanCustom.toLowerCase()) &&
      !finalList.some((s) => s.trim().toLowerCase() === cleanCustom.toLowerCase())
    ) {
      finalList.push(cleanCustom);
    }
    if (finalList.length === 0) return;
    onAddRooms(finalList);
    setSelected([]);
    setCustomRoom('');
    setQuery('');
    onClose();
  };

  const handleClose = () => {
    setSelected([]);
    setCustomRoom('');
    setQuery('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-[1px] p-3 sm:p-5"
      onClick={handleClose}
    >
      <div
        className="bg-white w-full max-w-3xl max-h-[88vh] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#1F4E78] text-white flex items-start justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-sky-200 shrink-0" />
              <h3 className="text-sm sm:text-base font-bold leading-snug">
                Pilih Daftar Gedung &amp; Ruang ({jenjang})
              </h3>
            </div>
            <p className="text-xs text-sky-100/90 mt-1">
              Centang ruang yang dimiliki sekolah Anda lalu klik Tambahkan. Setelah masuk ke tabel,
              peralatan langsung diinput pada masing-masing baris ruang.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Tutup daftar gedung"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Quick Actions */}
        <div className="px-5 py-3 border-b border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Cari nama gedung atau ruang ${jenjang}...`}
              className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/25 focus:border-[#0D6EFD]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Hapus pencarian"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => setSelected([])}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline whitespace-nowrap self-end sm:self-auto"
            >
              Bersihkan pilihan ({selected.length})
            </button>
          )}
        </div>

        {/* Grouped Building List */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4">
          {filteredCatalog.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500">
              Tidak ada gedung atau ruang yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredCatalog.map((group) => {
              const selectable = group.ruang.filter(
                (r) => !existingSet.has(r.trim().toLowerCase())
              );
              const allChosen =
                selectable.length > 0 && selectable.every((r) => selectedSet.has(r));
              const chosenInGroup = selectable.filter((r) => selectedSet.has(r)).length;

              return (
                <div
                  key={group.id}
                  className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                >
                  <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-[13px] font-bold text-[#1F4E78]">
                        {group.namaGedung}
                      </h4>
                      {group.catatan && (
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {group.catatan}
                        </p>
                      )}
                    </div>
                    {selectable.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => toggleGroupAll(group.ruang)}
                        className="text-[11px] font-semibold text-[#0D6EFD] hover:underline whitespace-nowrap shrink-0"
                      >
                        {allChosen
                          ? 'Batal semua'
                          : chosenInGroup > 0
                            ? `Pilih sisa (${selectable.length - chosenInGroup})`
                            : `Pilih semua (${selectable.length})`}
                      </button>
                    ) : (
                      <span className="text-[11px] font-medium text-emerald-700 whitespace-nowrap shrink-0">
                        Semua sudah ada
                      </span>
                    )}
                  </div>
                  <div className="divide-y divide-slate-100">
                    {group.ruang.map((roomName) => {
                      const alreadyAdded = existingSet.has(roomName.trim().toLowerCase());
                      const isChecked = alreadyAdded || selectedSet.has(roomName);
                      return (
                        <label
                          key={roomName}
                          className={`flex items-start gap-2.5 px-3.5 py-2 text-xs transition-colors ${
                            alreadyAdded
                              ? 'bg-slate-50/70 text-slate-400 cursor-not-allowed'
                              : isChecked
                                ? 'bg-sky-50/70 text-slate-900 cursor-pointer'
                                : 'hover:bg-slate-50 text-slate-700 cursor-pointer'
                          }`}
                        >
                          <input
                            type="checkbox"
                            disabled={alreadyAdded}
                            checked={isChecked}
                            onChange={() => toggleRoom(roomName)}
                            className="mt-0.5 rounded border-slate-300 text-[#0D6EFD] focus:ring-[#0D6EFD]"
                          />
                          <span className="flex-1 leading-snug">{roomName}</span>
                          {alreadyAdded && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 whitespace-nowrap shrink-0">
                              <Check className="w-3 h-3" />
                              Sudah ada
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Optional Custom Room + Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-white flex flex-col sm:flex-row sm:items-center gap-2 shrink-0">
          <input
            type="text"
            value={customRoom}
            onChange={(e) => setCustomRoom(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddCustom();
              }
            }}
            placeholder="Ruang khusus tidak ada di daftar? Ketik namanya di sini..."
            className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D6EFD]/25 focus:border-[#0D6EFD]"
          />
          <button
            type="button"
            disabled={!customRoom.trim()}
            onClick={handleAddCustom}
            className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#1F4E78] bg-[#EEF5FC] hover:bg-[#DDEBF8] disabled:opacity-45 border border-[#1F4E78]/20 rounded-lg transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            Pilih Ruang Ini
          </button>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-600">
            {selected.length > 0 ? (
              <>
                Dipilih: <strong className="text-[#1F4E78]">{selected.length} ruang</strong> siap
                ditambahkan
              </>
            ) : (
              'Centang minimal 1 ruang dari daftar di atas'
            )}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Batal
            </button>
            <button
              type="button"
              disabled={selected.length === 0 && !customRoom.trim()}
              onClick={handleConfirm}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D6EFD] hover:bg-[#0B5ED7] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Tambahkan {selected.length > 0 ? `${selected.length} Ruang` : 'Ruang'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
