import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Seo } from '../../components/seo/Seo';
import { api, unwrap } from '../../lib/api';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ErrorState } from '../../components/ui/ErrorState';
import { Skeleton } from '../../components/ui/Skeleton';
import { formatRsd } from '../../lib/formatters';
import { AdminIcon, StatusBadge, ConfirmDialog, slugifySr } from '../../components/admin/AdminUi';

const emptyPlant = { categoryId: '', nameSr: '', latinName: '', slug: '', shortDescription: '', description: '', lightRequirement: '', watering: '', frostResistance: '', maxHeight: '', maxWidth: '', isFeatured: false, isActive: true };
const emptyVariant = { label: '', heightRange: '', sku: '', priceRsd: 0, stockQty: 0, isActive: true };

export function AdminPlantsPage() {
  const [plants, setPlants] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [form, setForm] = useState<any>(emptyPlant);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selected, setSelected] = useState<any>(null);
  const [variantForm, setVariantForm] = useState<any>(emptyVariant);
  const [imageUrl, setImageUrl] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [confirmDeletePlant, setConfirmDeletePlant] = useState<any>(null);
  const [confirmDeleteVariant, setConfirmDeleteVariant] = useState<any>(null);
  const [confirmDeleteImage, setConfirmDeleteImage] = useState<any>(null);

  const loadPlants = async () => {
    setLoading(true);
    try { const r = await api<any>('/plants/admin/all?pageSize=200'); setPlants(r.data ?? []); }
    catch (e: any) { setError(e.message); }
    finally { setLoading(false); }
  };
  const loadCategories = () => api<any>('/categories/admin/all').then((r) => setCategories(unwrap(r))).catch(() => {});
  const loadSelected = async (slug: string) => { const r = await api<any>(`/plants/admin/slug/${slug}`); setSelected(unwrap(r)); };
  useEffect(() => { loadCategories(); void loadPlants(); }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return plants.filter((p) => {
      if (categoryFilter && String(p.categoryId) !== categoryFilter) return false;
      if (q && !`${p.nameSr} ${p.latinName} ${p.slug}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [plants, search, categoryFilter]);

  function openNew() { setForm(emptyPlant); setEditingId(null); setSelected(null); setSlugTouched(false); setShowForm(true); setError(''); }
  function closeForm() { setShowForm(false); setEditingId(null); setSelected(null); setForm(emptyPlant); setVariantForm(emptyVariant); setImageUrl(''); setImageAlt(''); setSlugTouched(false); }

  function onNameChange(value: string) {
    setForm((prev: any) => {
      const next = { ...prev, nameSr: value };
      if (!slugTouched || !prev.slug) next.slug = slugifySr(value);
      return next;
    });
  }

  async function submitPlant(e: FormEvent) {
    e.preventDefault(); setError('');
    try {
      const payload = { ...form, categoryId: Number(form.categoryId), lightRequirement: form.lightRequirement || null };
      if (editingId) await api(`/plants/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      else await api('/plants', { method: 'POST', body: JSON.stringify(payload) });
      closeForm();
      await loadPlants();
    } catch (err: any) { setError(err.message); }
  }

  async function editPlant(p: any) {
    setError('');
    setEditingId(p.id);
    setForm({ categoryId: String(p.categoryId), nameSr: p.nameSr, latinName: p.latinName, slug: p.slug, shortDescription: p.shortDescription ?? '', description: p.description ?? '', lightRequirement: p.lightRequirement ?? '', watering: p.watering ?? '', frostResistance: p.frostResistance ?? '', maxHeight: p.maxHeight ?? '', maxWidth: p.maxWidth ?? '', isFeatured: !!p.isFeatured, isActive: !!p.isActive });
    setSlugTouched(true);
    setShowForm(true);
    try { await loadSelected(p.slug); } catch (e: any) { setError(e.message); }
  }

  async function removePlant(p: any) {
    try {
      await api(`/plants/${p.id}`, { method: 'DELETE' });
      setConfirmDeletePlant(null);
      if (editingId === p.id) closeForm();
      await loadPlants();
    } catch (e: any) { setError(e.message); setConfirmDeletePlant(null); }
  }

  async function addVariant(e: FormEvent) {
    e.preventDefault(); if (!selected) return; setError('');
    try {
      await api(`/variants/plant/${selected.id}`, { method: 'POST', body: JSON.stringify({ ...variantForm, priceRsd: Number(variantForm.priceRsd), stockQty: Number(variantForm.stockQty) }) });
      setVariantForm(emptyVariant); await loadSelected(selected.slug); await loadPlants();
    } catch (err: any) { setError(err.message); }
  }
  async function removeVariant(v: any) {
    if (!selected) return;
    try { await api(`/variants/${v.id}`, { method: 'DELETE' }); setConfirmDeleteVariant(null); await loadSelected(selected.slug); await loadPlants(); } catch (e: any) { setError(e.message); setConfirmDeleteVariant(null); }
  }

  async function addImageByUrl(e: FormEvent) {
    e.preventDefault(); if (!selected || !imageUrl) return; setError('');
    try { await api(`/uploads/plants/${selected.id}/images`, { method: 'POST', body: JSON.stringify({ url: imageUrl, altSr: imageAlt || selected.nameSr, sortOrder: (selected.images?.length ?? 0), isPrimary: (selected.images?.length ?? 0) === 0 }) }); setImageUrl(''); setImageAlt(''); await loadSelected(selected.slug); } catch (err: any) { setError(err.message); }
  }
  async function uploadImage(file: File) {
    if (!selected) return; setError('');
    try {
      const fd = new FormData(); fd.append('file', file);
      const up = await api<any>('/uploads/image', { method: 'POST', body: fd });
      const url = unwrap<any>(up).url;
      await api(`/uploads/plants/${selected.id}/images`, { method: 'POST', body: JSON.stringify({ url, altSr: imageAlt || selected.nameSr, sortOrder: (selected.images?.length ?? 0), isPrimary: (selected.images?.length ?? 0) === 0 }) });
      setImageAlt(''); await loadSelected(selected.slug);
    } catch (err: any) { setError(err.message); }
  }
  async function removeImage(img: any) {
    if (!selected) return;
    try { await api(`/uploads/plants/images/${img.id}`, { method: 'DELETE' }); setConfirmDeleteImage(null); await loadSelected(selected.slug); } catch (e: any) { setError(e.message); setConfirmDeleteImage(null); }
  }

  return (
    <div>
      <Seo title="Admin biljke" noindex path="/admin/biljke" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Katalog</p>
          <h1 className="mt-2 font-heading text-3xl text-text-primary sm:text-4xl">Biljke</h1>
          <p className="mt-1 text-sm text-text-secondary">Pregledajte, pretražujte i uređujte biljke u katalogu.</p>
        </div>
        <Button onClick={openNew} className="shrink-0"><AdminIcon name="plus" /> Dodaj novu biljku</Button>
      </div>

      {error && <div className="mt-4"><ErrorState description={error} /></div>}

      <div className="mt-6 rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-[1fr_220px]">
          <label className="relative block">
            <span className="sr-only">Pretraga biljaka</span>
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"><AdminIcon name="search" className="h-4 w-4" /></span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pretraži po nazivu ili latinskom nazivu..." className="w-full rounded-input border border-border bg-white py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-brand" />
          </label>
          <label className="block">
            <span className="sr-only">Filter po kategoriji</span>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="w-full rounded-input border border-border bg-white px-3 py-2.5 text-sm text-text-primary focus:border-brand">
              <option value="">Sve kategorije</option>
              {categories.map((c) => <option key={c.id} value={String(c.id)}>{c.nameSr}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-3 text-xs text-text-secondary">{filtered.length} od {plants.length} biljaka</p>
      </div>

      <div className="mt-4 overflow-hidden rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#efece4]/60 text-text-secondary">
              <tr>
                <th className="px-4 py-3 font-medium">Biljka</th>
                <th className="px-4 py-3 font-medium hidden lg:table-cell">Kategorija</th>
                <th className="px-4 py-3 font-medium hidden sm:table-cell">Cena</th>
                <th className="px-4 py-3 font-medium hidden md:table-cell">Lager</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Akcije</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-t border-border"><td className="px-4 py-4" colSpan={6}><Skeleton className="h-12 w-full rounded-[0.8rem]" /></td></tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td className="px-4 py-10 text-center text-text-secondary" colSpan={6}>Nema biljaka za izabrani filter.</td></tr>
              ) : filtered.map((p) => {
                const thumb = p.images?.[0]?.url;
                const stock = Number(p.totalStock ?? 0);
                return (
                  <tr key={p.id} className={`border-t border-border transition-colors hover:bg-bg-secondary/25 ${editingId === p.id ? 'bg-[#eaf2e6]/50' : ''}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[0.7rem_0.25rem_0.7rem_0.25rem] border border-border bg-bg-secondary/40">
                          {thumb ? <img src={thumb} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" /> : <div className="flex h-full w-full items-center justify-center text-text-secondary/50"><AdminIcon name="plants" /></div>}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-text-primary truncate">{p.nameSr}</p>
                          <p className="text-xs italic text-text-secondary truncate">{p.latinName}</p>
                          <p className="mt-0.5 text-xs text-text-secondary lg:hidden">{p.category?.nameSr ?? ''}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell text-text-secondary">{p.category?.nameSr ?? '—'}</td>
                    <td className="px-4 py-3 hidden sm:table-cell whitespace-nowrap text-text-primary">{p.minPriceRsd != null ? `od ${formatRsd(p.minPriceRsd)}` : '—'}</td>
                    <td className="px-4 py-3 hidden md:table-cell"><StatusBadge tone={stock <= 0 ? 'danger' : stock < 10 ? 'warning' : 'success'}>{stock <= 0 ? 'Nema' : `${stock} kom.`}</StatusBadge></td>
                    <td className="px-4 py-3"><StatusBadge tone={p.isActive ? 'success' : 'neutral'}>{p.isActive ? 'Aktivna' : 'Neaktivna'}</StatusBadge></td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => editPlant(p)} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-button border border-border bg-white px-3 text-xs font-medium text-text-primary hover:bg-bg-secondary"><AdminIcon name="edit" className="h-4 w-4" /> <span className="hidden sm:inline">Izmeni</span></button>
                        <button onClick={() => setConfirmDeletePlant(p)} className="inline-flex min-h-[36px] items-center gap-1.5 rounded-button border border-[#efc8c1] bg-[#fff7f6] px-3 text-xs font-medium text-[#a2453e] hover:bg-[#fdeaea]"><AdminIcon name="trash" className="h-4 w-4" /> <span className="hidden sm:inline">Obriši</span></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-[#1c241b]/35" role="dialog" aria-modal="true" aria-label={editingId ? 'Izmena biljke' : 'Nova biljka'} onClick={closeForm}>
          <div className="h-full w-full max-w-3xl overflow-y-auto border-l border-border bg-[#F9F8F6] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-[#F9F8F6]/95 px-5 py-4 backdrop-blur sm:px-6">
              <div>
                <h2 className="font-heading text-2xl text-text-primary">{editingId ? 'Izmena biljke' : 'Nova biljka'}</h2>
                <p className="text-xs text-text-secondary">{editingId ? 'Izmenite podatke, varijacije i slike.' : 'Popunite osnovne podatke o biljci.'}</p>
              </div>
              <button onClick={closeForm} className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border bg-white text-text-secondary hover:text-text-primary" aria-label="Zatvori"><AdminIcon name="close" /></button>
            </div>

            <div className="space-y-8 p-5 sm:p-6">
              <form onSubmit={submitPlant} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm sm:col-span-2">
                    <span className="mb-1.5 block font-medium text-text-primary">Kategorija *</span>
                    <select className="w-full rounded-input border border-border bg-white px-3 py-3 text-sm" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} required>
                      <option value="">Izaberite kategoriju</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.nameSr}</option>)}
                    </select>
                  </label>
                  <Input label="Naziv biljke (SR) *" name="nameSr" value={form.nameSr} onChange={(e) => onNameChange(e.target.value)} placeholder="npr. Japanska ukrasna šljiva" required />
                  <Input label="Latinski naziv *" name="latinName" value={form.latinName} onChange={(e) => setForm({ ...form, latinName: e.target.value })} placeholder="npr. Prunus serrulata" required />
                  <Input label="Slug (URL adresa)" name="slug" value={form.slug} onChange={(e) => { setSlugTouched(true); setForm({ ...form, slug: e.target.value }); }} placeholder="automatski-se-generise" hint="Automatski se popunjava iz naziva, možete ručno izmeniti." />
                  <label className="block text-sm">
                    <span className="mb-1.5 block font-medium text-text-primary">Svetlost</span>
                    <select className="w-full rounded-input border border-border bg-white px-3 py-3 text-sm" value={form.lightRequirement} onChange={(e) => setForm({ ...form, lightRequirement: e.target.value })}>
                      <option value="">— nije navedeno —</option>
                      <option value="sunce">Sunce</option>
                      <option value="polusenka">Polusenka</option>
                      <option value="hlad">Hlad</option>
                    </select>
                  </label>
                </div>
                <Input label="Kratak opis" name="shortDescription" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} placeholder="Kratka rečenica za karticu u katalogu" />
                <label className="block text-sm">
                  <span className="mb-1.5 block font-medium text-text-primary">Detaljan opis</span>
                  <textarea className="w-full rounded-input border border-border bg-white px-3 py-3 text-sm" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Detaljniji opis biljke, karakteristike, saveti..." />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Zalivanje" name="watering" value={form.watering} onChange={(e) => setForm({ ...form, watering: e.target.value })} placeholder="npr. Umereno, redovno leti" />
                  <Input label="Otpornost na mraz" name="frostResistance" value={form.frostResistance} onChange={(e) => setForm({ ...form, frostResistance: e.target.value })} placeholder="npr. Do -20°C" />
                  <Input label="Maksimalna visina" name="maxHeight" value={form.maxHeight} onChange={(e) => setForm({ ...form, maxHeight: e.target.value })} placeholder="npr. 3-4 m" />
                  <Input label="Maksimalna širina" name="maxWidth" value={form.maxWidth} onChange={(e) => setForm({ ...form, maxWidth: e.target.value })} placeholder="npr. 2-3 m" />
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-3 rounded-[1rem_0.4rem_1rem_0.4rem] bg-bg-secondary/25 p-4 text-sm">
                  <label className="flex items-center gap-2"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} className="h-4 w-4 accent-brand" /> <span>Izdvojena na početnoj</span></label>
                  <label className="flex items-center gap-2"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="h-4 w-4 accent-brand" /> <span>Aktivna (vidljiva na sajtu)</span></label>
                </div>
                <div className="flex gap-2">
                  <Button type="submit">{editingId ? 'Sačuvaj izmene' : 'Dodaj biljku'}</Button>
                  <Button type="button" variant="secondary" onClick={closeForm}>Otkaži</Button>
                </div>
              </form>

              {selected && (
                <>
                  <section className="border-t border-border pt-6">
                    <h3 className="font-heading text-xl text-text-primary">Varijacije i cene</h3>
                    <p className="mt-1 text-sm text-text-secondary">Dodajte veličine, pakovanja ili varijante sa cenom i lagerom.</p>
                    <form onSubmit={addVariant} className="mt-4 grid gap-3 sm:grid-cols-2">
                      <Input label="Naziv varijacije *" name="label" value={variantForm.label} onChange={(e) => setVariantForm({ ...variantForm, label: e.target.value })} placeholder="npr. Sadnica 80-100cm" required />
                      <Input label="Visina/opseg" name="heightRange" value={variantForm.heightRange} onChange={(e) => setVariantForm({ ...variantForm, heightRange: e.target.value })} placeholder="npr. 80-100 cm" />
                      <Input label="SKU / šifra *" name="sku" value={variantForm.sku} onChange={(e) => setVariantForm({ ...variantForm, sku: e.target.value })} placeholder="npr. ZH-BILJKA-001" required />
                      <div className="grid grid-cols-2 gap-3">
                        <Input label="Cena (RSD) *" name="priceRsd" type="number" min="0" value={String(variantForm.priceRsd)} onChange={(e) => setVariantForm({ ...variantForm, priceRsd: e.target.value })} />
                        <Input label="Lager (kom.) *" name="stockQty" type="number" min="0" value={String(variantForm.stockQty)} onChange={(e) => setVariantForm({ ...variantForm, stockQty: e.target.value })} />
                      </div>
                      <div className="sm:col-span-2"><Button type="submit" variant="secondary"><AdminIcon name="plus" /> Dodaj varijaciju</Button></div>
                    </form>
                    <div className="mt-4 space-y-2">
                      {(selected.variants ?? []).map((v: any) => (
                        <div key={v.id} className="flex flex-col gap-2 rounded-[0.9rem_0.35rem_0.9rem_0.35rem] border border-border bg-white/60 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="text-sm">
                            <p className="font-medium text-text-primary">{v.label} <span className="font-normal text-text-secondary">· {v.sku}</span></p>
                            <p className="text-text-secondary">{formatRsd(v.priceRsd)} · Lager: {v.stockQty}</p>
                          </div>
                          <button onClick={() => setConfirmDeleteVariant(v)} className="inline-flex min-h-[36px] items-center gap-1.5 self-start rounded-button border border-[#efc8c1] bg-[#fff7f6] px-3 text-xs font-medium text-[#a2453e] hover:bg-[#fdeaea]"><AdminIcon name="trash" className="h-4 w-4" /> Obriši</button>
                        </div>
                      ))}
                      {!(selected.variants ?? []).length && <p className="text-sm text-text-secondary">Nema varijacija. Dodajte bar jednu da bi biljka imala cenu.</p>}
                    </div>
                  </section>

                  <section className="border-t border-border pt-6">
                    <h3 className="font-heading text-xl text-text-primary">Slike</h3>
                    <p className="mt-1 text-sm text-text-secondary">Dodajte slike putem URL adrese ili otpremanjem fajla.</p>
                    <form onSubmit={addImageByUrl} className="mt-4 space-y-3">
                      <Input label="URL slike" name="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://... ili /images/plants/..." />
                      <Input label="Alt tekst (opis slike)" name="imageAlt" value={imageAlt} onChange={(e) => setImageAlt(e.target.value)} placeholder={selected.nameSr || 'Opis slike'} />
                      <div className="flex flex-wrap gap-2">
                        <Button type="submit" variant="secondary">Dodaj URL</Button>
                        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-button border border-border px-4 text-sm font-medium text-text-primary hover:bg-bg-secondary">
                          <AdminIcon name="plus" className="h-4 w-4" /> Otpremi sliku
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void uploadImage(f); e.currentTarget.value = ''; }} />
                        </label>
                      </div>
                    </form>
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {(selected.images ?? []).map((img: any) => (
                        <div key={img.id} className="overflow-hidden rounded-[0.9rem_0.35rem_0.9rem_0.35rem] border border-border bg-white">
                          <img src={img.url} alt={img.altSr || ''} loading="lazy" decoding="async" className="h-28 w-full object-cover" />
                          <div className="p-2">
                            {img.isPrimary && <span className="mb-1 inline-block rounded-full bg-[#e7f3e3] px-2 py-0.5 text-[10px] font-medium text-[#2f6a31]">Glavna</span>}
                            <button onClick={() => setConfirmDeleteImage(img)} className="block text-xs font-medium text-[#a2453e] hover:underline">Obriši sliku</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog open={!!confirmDeletePlant} title="Obrisati biljku?" message={confirmDeletePlant ? `Biljka „${confirmDeletePlant.nameSr}" biće obrisana ili deaktivirana ako postoji u porudžbinama.` : ''} confirmLabel="Obriši biljku" onConfirm={() => removePlant(confirmDeletePlant)} onCancel={() => setConfirmDeletePlant(null)} />
      <ConfirmDialog open={!!confirmDeleteVariant} title="Obrisati varijaciju?" message={confirmDeleteVariant ? `Varijacija „${confirmDeleteVariant.label}" (${confirmDeleteVariant.sku}) biće obrisana/deaktivirana.` : ''} confirmLabel="Obriši varijaciju" onConfirm={() => removeVariant(confirmDeleteVariant)} onCancel={() => setConfirmDeleteVariant(null)} />
      <ConfirmDialog open={!!confirmDeleteImage} title="Obrisati sliku?" message="Slika će biti uklonjena sa ove biljke." confirmLabel="Obriši sliku" onConfirm={() => removeImage(confirmDeleteImage)} onCancel={() => setConfirmDeleteImage(null)} />
    </div>
  );
}