import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Seo } from '../../components/seo/Seo';
import { api, unwrap } from '../../lib/api';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { ErrorState } from '../../components/ui/ErrorState';
import { Skeleton } from '../../components/ui/Skeleton';
import { AdminIcon, StatusBadge, ConfirmDialog, slugifySr } from '../../components/admin/AdminUi';

type Cat = any;
const empty = { nameSr: '', slug: '', description: '', imageUrl: '', parentId: '' as string, sortOrder: 0, isActive: true };

function CategoryThumb({ src, name, size = 'md' }: { src?: string | null; name: string; size?: 'sm' | 'md' }) {
  const [broken, setBroken] = useState(false);
  const dim = size === 'sm' ? 'h-10 w-10 rounded-[0.65rem_0.25rem_0.65rem_0.25rem]' : 'h-12 w-12 rounded-[0.8rem_0.3rem_0.8rem_0.3rem]';
  const showImg = !!src && !broken;
  return (
    <div className={`${dim} shrink-0 overflow-hidden border border-border bg-[#eceae3]`}>
      {showImg ? (
        <img src={src!} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" onError={() => setBroken(true)} />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-brand/45">
          <AdminIcon name="plants" className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
        </div>
      )}
    </div>
  );
}

function displayName(cat: Cat, byId: Map<number, Cat>): string {
  const parent = cat.parentId ? byId.get(Number(cat.parentId)) : null;
  if (!parent) return cat.nameSr;
  const parentLabel = displayName(parent, byId);
  if (cat.nameSr.toLowerCase().startsWith(parentLabel.toLowerCase() + ' - ')) return cat.nameSr;
  return `${parentLabel} - ${cat.nameSr}`;
}

function depthOf(cat: Cat, byId: Map<number, Cat>): number {
  let d = 0;
  let cur = cat;
  while (cur?.parentId) { d++; cur = byId.get(Number(cur.parentId)); if (d > 5) break; }
  return d;
}

export function AdminCategoriesPage() {
  const [items, setItems] = useState<Cat[]>([]);
  const [form, setForm] = useState<any>(empty);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [slugTouched, setSlugTouched] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Cat | null>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const load = () => {
    setLoading(true);
    api<any>('/categories/admin/all')
      .then((r) => {
        const data = unwrap(r) as Cat[];
        setItems(data);
        setExpanded((prev) => {
          const next = { ...prev };
          for (const c of data) if (c.parentId == null && next[String(c.id)] === undefined) next[String(c.id)] = true;
          return next;
        });
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  const byId = useMemo(() => new Map(items.map((c) => [Number(c.id), c])), [items]);
  const childrenByParent = useMemo(() => {
    const map = new Map<number, Cat[]>();
    for (const c of items) {
      if (c.parentId == null) continue;
      const pid = Number(c.parentId);
      const arr = map.get(pid) ?? [];
      arr.push(c);
      map.set(pid, arr);
    }
    for (const arr of map.values()) arr.sort((a, b) => (a.sortOrder - b.sortOrder) || a.nameSr.localeCompare(b.nameSr, 'sr'));
    return map;
  }, [items]);
  const roots = useMemo(() => items.filter((c) => c.parentId == null).sort((a, b) => (a.sortOrder - b.sortOrder) || a.nameSr.localeCompare(b.nameSr, 'sr')), [items]);

  function openNew(parentId?: number | null) {
    setForm({ ...empty, parentId: parentId ? String(parentId) : '' });
    setEditingId(null); setSlugTouched(false); setShowForm(true); setError('');
  }
  function openEdit(c: Cat) {
    setEditingId(c.id);
    setForm({ nameSr: c.nameSr, slug: c.slug, description: c.description ?? '', imageUrl: c.imageUrl ?? '', parentId: c.parentId ? String(c.parentId) : '', sortOrder: c.sortOrder ?? 0, isActive: !!c.isActive });
    setSlugTouched(true); setShowForm(true); setError('');
  }
  function closeForm() { setShowForm(false); setEditingId(null); setForm(empty); setSlugTouched(false); }

  function onNameChange(value: string) {
    setForm((prev: any) => {
      const next = { ...prev, nameSr: value };
      if (!slugTouched || !prev.slug) next.slug = slugifySr(value);
      return next;
    });
  }

  async function uploadImage(file: File) {
    setError('');
    try {
      const fd = new FormData(); fd.append('file', file);
      const up = await api<any>('/uploads/image', { method: 'POST', body: fd });
      const url = unwrap<any>(up).url;
      setForm((prev: any) => ({ ...prev, imageUrl: url }));
    } catch (err: any) { setError(err.message); }
  }

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    try {
      const payload = {
        ...form,
        sortOrder: Number(form.sortOrder || 0),
        description: form.description || null,
        imageUrl: form.imageUrl || null,
        parentId: form.parentId ? Number(form.parentId) : null,
      };
      if (editingId) await api(`/categories/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      else await api('/categories', { method: 'POST', body: JSON.stringify(payload) });
      closeForm();
      load();
    } catch (err: any) { setError(err.message); }
  }

  async function remove(c: Cat) {
    try {
      await api(`/categories/${c.id}`, { method: 'DELETE' });
      setConfirmDelete(null);
      if (editingId === c.id) closeForm();
      load();
    } catch (err: any) { setError(err.message); setConfirmDelete(null); }
  }

  function toggle(id: number) { setExpanded((prev) => ({ ...prev, [String(id)]: !prev[String(id)] })); }

  const editingHasChildren = editingId ? (childrenByParent.get(editingId)?.length ?? 0) > 0 : false;
  const parentOptions = useMemo(() => {
    function isDescendant(candidateId: number, ancestorId: number): boolean {
      let cur = byId.get(candidateId);
      let guard = 0;
      while (cur && cur.parentId && guard < 10) {
        if (Number(cur.parentId) === ancestorId) return true;
        cur = byId.get(Number(cur.parentId));
        guard++;
      }
      return false;
    }
    return items
      .filter((c) => {
        if (editingId && c.id === editingId) return false;
        if (editingId && isDescendant(c.id, editingId)) return false;
        return depthOf(c, byId) <= 1; // allow root or level1 as parent => creates level1 or level2
      })
      .sort((a, b) => displayName(a, byId).localeCompare(displayName(b, byId), 'sr'));
  }, [items, byId, editingId]);

  function RowActions({ c }: { c: Cat }) {
    const d = depthOf(c, byId);
    return (
      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        <StatusBadge tone={c.isActive ? 'success' : 'neutral'}>{c.isActive ? 'Aktivna' : 'Neaktivna'}</StatusBadge>
        {d < 2 && <button onClick={() => openNew(c.id)} className="inline-flex min-h-[34px] items-center gap-1.5 rounded-button border border-border bg-white px-3 text-xs font-medium text-text-primary hover:bg-bg-secondary"><AdminIcon name="plus" className="h-4 w-4" /> Potkategorija</button>}
        <button onClick={() => openEdit(c)} className="inline-flex min-h-[34px] items-center gap-1.5 rounded-button border border-border bg-white px-3 text-xs font-medium text-text-primary hover:bg-bg-secondary"><AdminIcon name="edit" className="h-4 w-4" /> Izmeni</button>
        <button onClick={() => setConfirmDelete(c)} className="inline-flex min-h-[34px] items-center gap-1.5 rounded-button border border-[#efc8c1] bg-[#fff7f6] px-3 text-xs font-medium text-[#a2453e] hover:bg-[#fdeaea]"><AdminIcon name="trash" className="h-4 w-4" /> Obriši</button>
      </div>
    );
  }

  function renderNode(c: Cat, level: number) {
    const children = childrenByParent.get(c.id) ?? [];
    const isOpen = !!expanded[String(c.id)];
    const hasChildren = children.length > 0;
    const label = displayName(c, byId);
    const indent = level === 0 ? '' : level === 1 ? 'sm:pl-[4.75rem]' : 'sm:pl-[7.5rem]';
    const bg = level === 0 ? '' : level === 1 ? 'bg-[#fbfaf7]' : 'bg-[#f7f5f0]';

    if (level === 0) {
      return (
        <section key={c.id} className="overflow-hidden rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70">
          <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <button onClick={() => toggle(c.id)} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-button border border-border bg-white text-text-secondary hover:text-text-primary" aria-label={isOpen ? `Sakrij: ${c.nameSr}` : `Prikaži: ${c.nameSr}`} aria-expanded={isOpen}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <CategoryThumb src={c.imageUrl} name={c.nameSr} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-text-primary">{c.nameSr}</p>
                  <span className="rounded-full bg-bg-secondary/70 px-2 py-0.5 text-[11px] text-text-secondary">{children.length} stavki</span>
                </div>
                <p className="truncate text-xs text-text-secondary">/{c.slug}</p>
              </div>
            </div>
            <RowActions c={c} />
          </div>
          {isOpen && (
            <div className="border-t border-border">
              {children.length === 0 ? <p className="px-5 py-4 text-sm text-text-secondary sm:pl-[4.75rem]">Nema potkategorija.</p> : <div className="divide-y divide-border/80">{children.map((ch) => renderNode(ch, 1))}</div>}
            </div>
          )}
        </section>
      );
    }

    return (
      <div key={c.id} className={bg}>
        <div className={`flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 ${indent} ${editingId === c.id ? 'bg-[#eaf2e6]/50' : ''}`}>
          <div className="flex min-w-0 items-center gap-3">
            {hasChildren ? (
              <button onClick={() => toggle(c.id)} className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-button border border-border bg-white text-text-secondary hover:text-text-primary" aria-label={isOpen ? `Sakrij: ${c.nameSr}` : `Prikaži: ${c.nameSr}`} aria-expanded={isOpen}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            ) : <span className="h-8 w-8 shrink-0" aria-hidden="true" />}
            <CategoryThumb src={c.imageUrl} name={c.nameSr} size="sm" />
            <div className="min-w-0">
              <p className="truncate font-medium text-text-primary" title={label}>{label}</p>
              <p className="truncate text-xs text-text-secondary">/{c.slug}{hasChildren ? ` · ${children.length} stavki` : ''}</p>
            </div>
          </div>
          <RowActions c={c} />
        </div>
        {hasChildren && isOpen && <div className="divide-y divide-border/70 border-t border-border/70">{children.map((ch) => renderNode(ch, level + 1))}</div>}
      </div>
    );
  }

  const selectedParent = form.parentId ? byId.get(Number(form.parentId)) : null;
  const formDepth = selectedParent ? depthOf(selectedParent, byId) + 1 : 0;

  return (
    <div>
      <Seo title="Admin kategorije" noindex path="/admin/kategorije" />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Katalog</p>
          <h1 className="mt-2 font-heading text-3xl text-text-primary sm:text-4xl">Kategorije</h1>
          <p className="mt-1 text-sm text-text-secondary">Glavne kategorije, potkategorije i slike — pregledno organizovano.</p>
        </div>
        <Button onClick={() => openNew(null)} className="shrink-0"><AdminIcon name="plus" /> Dodaj kategoriju</Button>
      </div>

      {error && <div className="mt-4"><ErrorState description={error} /></div>}

      <div className="mt-6 space-y-4">
        {loading ? (
          <div className="space-y-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-[1.5rem_0.6rem_1.5rem_0.6rem]" />)}</div>
        ) : roots.length === 0 ? (
          <div className="rounded-[1.5rem_0.6rem_1.5rem_0.6rem] border border-border bg-white/70 px-5 py-10 text-center text-sm text-text-secondary">Nema kategorija.</div>
        ) : roots.map((r) => renderNode(r, 0))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-[#1c241b]/35" role="dialog" aria-modal="true" aria-label={editingId ? 'Izmena kategorije' : 'Nova kategorija'} onClick={closeForm}>
          <div className="h-full w-full max-w-xl overflow-y-auto border-l border-border bg-[#F9F8F6] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-[#F9F8F6]/95 px-5 py-4 backdrop-blur sm:px-6">
              <div>
                <h2 className="font-heading text-2xl text-text-primary">{editingId ? 'Izmena kategorije' : 'Nova kategorija'}</h2>
                <p className="text-xs text-text-secondary">{editingId ? 'Izmenite podatke i sliku kategorije.' : 'Dodajte novu glavnu ili potkategoriju.'}</p>
              </div>
              <button onClick={closeForm} className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-border bg-white text-text-secondary hover:text-text-primary" aria-label="Zatvori"><AdminIcon name="close" /></button>
            </div>

            <form onSubmit={submit} className="space-y-4 p-5 sm:p-6">
              <Input label="Naziv kategorije" name="nameSr" value={form.nameSr} onChange={(e) => onNameChange(e.target.value)} placeholder="npr. Jabuka ili Stone sorte" required />
              <Input label="Slug (URL adresa)" name="slug" value={form.slug} onChange={(e) => { setSlugTouched(true); setForm({ ...form, slug: e.target.value }); }} placeholder="automatski-se-generise" hint="Automatski iz naziva; možete ručno izmeniti." />

              <label className="block text-sm">
                <span className="mb-1.5 block font-medium text-text-primary">Nadređena kategorija</span>
                <select className="w-full rounded-input border border-border bg-white px-3 py-3 text-sm" value={form.parentId} onChange={(e) => setForm({ ...form, parentId: e.target.value })} disabled={editingHasChildren}>
                  <option value="">— Nema (glavna kategorija) —</option>
                  {parentOptions.map((p) => <option key={p.id} value={String(p.id)}>{displayName(p, byId)}</option>)}
                </select>
                <p className="mt-1.5 text-xs text-text-secondary">{editingHasChildren ? 'Kategorija sa potkategorijama mora ostati na svom nivou.' : 'Izaberite gde kategorija pripada. Dozvoljeno do 3 nivoa.'}</p>
              </label>

              <div>
                <Input label="URL slike" name="imageUrl" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="/images/plants/... ili /images/categories/..." hint="Preporučena mala slika koja predstavlja kategoriju." />
                <div className="mt-3 flex items-center gap-3 rounded-[1rem_0.4rem_1rem_0.4rem] border border-border bg-white/60 p-3">
                  <CategoryThumb src={form.imageUrl || null} name={form.nameSr || 'Kategorija'} />
                  <div className="min-w-0 flex-1 text-xs text-text-secondary">
                    <p className="font-medium text-text-primary">Pregled slike</p>
                    <p className="truncate">{form.imageUrl ? form.imageUrl : 'Nema slike - prikazaće se rezervna ikonica.'}</p>
                  </div>
                  <label className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-button border border-border bg-white px-3 text-xs font-medium text-text-primary hover:bg-bg-secondary">
                    <AdminIcon name="plus" className="h-4 w-4" /> Otpremi
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void uploadImage(f); e.currentTarget.value = ''; }} />
                  </label>
                </div>
              </div>

              <Input label="Kratak opis (opciono)" name="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Kratak opis kategorije" />
              <Input label="Redosled prikaza" name="sortOrder" type="number" value={String(form.sortOrder)} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} hint="Manji broj se prikazuje ranije." />

              <label className="flex items-start gap-3 rounded-[1rem_0.4rem_1rem_0.4rem] bg-bg-secondary/25 p-4 text-sm text-text-primary">
                <input type="checkbox" checked={!!form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="mt-0.5 h-4 w-4 accent-brand" />
                <span><span className="font-medium">Aktivna kategorija</span><span className="block text-xs text-text-secondary">Neaktivne kategorije se ne prikazuju na sajtu.</span></span>
              </label>

              {form.parentId && <p className="text-xs text-text-secondary">Prikaz naziva: <span className="font-medium text-text-primary">{selectedParent ? `${displayName(selectedParent, byId)} - ${form.nameSr || '...'}` : form.nameSr || '...'}</span></p>}

              <div className="flex gap-2 pt-2">
                <Button type="submit">{editingId ? 'Sačuvaj izmene' : 'Dodaj kategoriju'}</Button>
                <Button type="button" variant="secondary" onClick={closeForm}>Otkaži</Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!confirmDelete}
        title="Obrisati kategoriju?"
        message={confirmDelete ? `Kategorija „${displayName(confirmDelete, byId)}" biće obrisana/deaktivirana. Ako ima potkategorije ili povezane biljke, biće deaktivirana radi bezbednosti.` : ''}
        confirmLabel="Obriši kategoriju"
        onConfirm={() => confirmDelete && remove(confirmDelete)}
        onCancel={() => setConfirmDelete(null)}
      />
    </div>
  );
}