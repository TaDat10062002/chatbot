"use client";

import { useState, type FormEvent } from "react";
import { Check, Pencil, Trash2, X } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { cn } from "@/src/lib/utils";

interface Props {
  id: string;
  title: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onRename: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function ConversationItem({ id, title, isSelected, onSelect, onRename, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(event: FormEvent) {
    event.preventDefault();
    const next = value.trim();
    if (!next) { setError("Tiêu đề không được để trống."); return; }
    setBusy(true);
    setError(null);
    try {
      await onRename(id, next);
      setEditing(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể đổi tên.");
    } finally { setBusy(false); }
  }

  async function remove() {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setBusy(true);
    setError(null);
    try { await onDelete(id); }
    catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể xóa hội thoại.");
      setBusy(false);
      setConfirmDelete(false);
    }
  }

  return (
    <div className="group rounded-lg">
      {editing ? (
        <form className="flex items-start gap-1" onSubmit={save}>
          <Textarea
            aria-label="Tiêu đề hội thoại"
            autoFocus
            className="min-h-9 flex-1 resize-none text-sm"
            disabled={busy}
            onChange={(event) => setValue(event.target.value)}
            rows={1}
            value={value}
          />
          <Button aria-label="Lưu tiêu đề" disabled={busy} size="icon-sm" type="submit" variant="ghost"><Check /></Button>
          <Button aria-label="Hủy sửa" disabled={busy} onClick={() => { setEditing(false); setValue(title); setError(null); }} size="icon-sm" type="button" variant="ghost"><X /></Button>
        </form>
      ) : (
        <div className={cn("flex items-center rounded-lg hover:bg-sidebar-accent", isSelected && "bg-sidebar-accent")}>
          <Button
            aria-current={isSelected ? "page" : undefined}
            className="min-w-0 flex-1 justify-start overflow-hidden px-3 py-2.5 font-normal"
            onClick={() => onSelect(id)}
            title={title}
            variant="ghost"
          >
            <span className="truncate">{title}</span>
          </Button>
          <Button aria-label={`Sửa tiêu đề ${title}`} className="size-7 opacity-70 hover:opacity-100" disabled={busy} onClick={() => { setValue(title); setEditing(true); setConfirmDelete(false); }} size="icon-sm" variant="ghost"><Pencil /></Button>
          <Button aria-label={confirmDelete ? `Xác nhận xóa ${title}` : `Xóa ${title}`} className={cn("mr-1 size-7 opacity-70 hover:opacity-100", confirmDelete && "text-destructive")} disabled={busy} onClick={remove} size="icon-sm" variant="ghost"><Trash2 /></Button>
        </div>
      )}
      {confirmDelete && !editing && <p className="px-2 text-xs text-destructive">Nhấn xóa lần nữa để xác nhận.</p>}
      {error && <p className="px-2 text-xs text-destructive" role="alert">{error}</p>}
    </div>
  );
}
