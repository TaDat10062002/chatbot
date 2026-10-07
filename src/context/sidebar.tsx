"use client";

import React, { useContext, useEffect, useState } from "react";
import { createContext } from "react";

export interface SideBarContextType {
  open: boolean;
  toggle: () => void;
}

export const SideBarContext = createContext<SideBarContextType | undefined>(
  undefined,
);

export default function SideBarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState<boolean>(true);

  const toggle = (): void => {
    setOpen((isOpen) => !isOpen);
  };

  return (
    <SideBarContext.Provider value={{ open, toggle }}>
      {children}
    </SideBarContext.Provider>
  );
}

export function useSideBar(): SideBarContextType {
  const context = useContext(SideBarContext);

  // 2. Bắt lỗi nếu component dùng hook mà quên bọc trong SideBarProvider
  if (!context) {
    throw new Error("useSideBar must be used within a SideBarProvider");
  }

  return context;
}
