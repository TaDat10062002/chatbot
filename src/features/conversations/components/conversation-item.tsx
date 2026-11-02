"use client";

import { useState, type FormEvent } from "react";
import { LoaderCircle, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/src/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/src/lib/utils";

interface Props {
  id: string;
  title: string;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onRename: (id: string, title: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

type Action = "rename" | "delete";

export default function ConversationItem({ id, title, isSelected, onSelect, onRename, onDelete }: Props) {
  const [action, setAction] = useState<Action>("rename");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [value, setValue] = useState(title);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function openAction(next: Action) {
    setValue(title);
    setError(null);
    setAction(next);
    setDialogOpen(true);
  }

  function closeAction() {
    if (busy) return;
    setDialogOpen(false);
    setError(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dialogOpen || busy) return;
    const next = value.trim();
    if (action === "rename" && !next) {
      setError("Tiêu đề không được để trống.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      if (action === "rename") await onRename(id, next);
      else await onDelete(id);
      setDialogOpen(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : action === "rename" ? "Không thể đổi tên." : "Không thể xóa hội thoại.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className={cn("group flex min-w-0 items-center rounded-lg hover:bg-sidebar-accent", isSelected && "bg-sidebar-accent")}>
        <Button
          aria-current={isSelected ? "page" : undefined}
          className="min-w-0 flex-1 justify-start overflow-hidden px-3 py-2.5 font-normal"
          onClick={() => onSelect(id)}
          title={title}
          variant="ghost"
        >
          <span className="truncate">{title}</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button aria-label={`Thao tác với ${title}`} className="mr-1 size-7 text-muted-foreground hover:text-foreground" size="icon-sm" variant="ghost">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onSelect={() => openAction("rename")}><Pencil />Sửa tên</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => openAction("delete")}><Trash2 />Xóa hội thoại</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) closeAction(); }}>
        <DialogContent aria-busy={busy}>
          <form onSubmit={submit} className="space-y-5">
            <DialogHeader>
              <DialogTitle>{action === "rename" ? "Sửa tên hội thoại" : "Xóa hội thoại?"}</DialogTitle>
              <DialogDescription>
                {action === "rename" ? "Đặt tên mới để dễ tìm lại hội thoại này." : "Hội thoại này sẽ bị xóa vĩnh viễn. Bạn không thể hoàn tác thao tác này."}
              </DialogDescription>
            </DialogHeader>
            {action === "rename" && (
              <div className="space-y-2">
                <label htmlFor={`conversation-title-${id}`} className="text-sm font-medium">Tiêu đề</label>
                <Input id={`conversation-title-${id}`} autoFocus disabled={busy} onChange={(event) => setValue(event.target.value)} value={value} aria-invalid={Boolean(error)} aria-describedby={error ? `conversation-error-${id}` : undefined} />
              </div>
            )}
            {action === "delete" && <p className="rounded-lg bg-muted px-3 py-2 text-sm break-words">{title}</p>}
            {error && <p id={`conversation-error-${id}`} className="text-sm text-destructive" role="alert">{error}</p>}
            <DialogFooter>
              <Button disabled={busy} onClick={closeAction} type="button" variant="outline">Hủy</Button>
              <Button aria-busy={busy} disabled={busy} type="submit" variant={action === "delete" ? "destructive" : "default"}>
                {busy && <LoaderCircle aria-hidden="true" className="animate-spin" />}
                {busy ? action === "rename" ? "Đang lưu..." : "Đang xóa..." : action === "rename" ? "Lưu thay đổi" : "Xóa hội thoại"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
