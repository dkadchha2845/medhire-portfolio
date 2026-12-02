'use client'

import { createContext, useContext, useState } from 'react'

type UI = { menuOpen: boolean; setMenuOpen: (v: boolean) => void }
const Ctx = createContext<UI>({ menuOpen: false, setMenuOpen: () => {} })
export const useUI = () => useContext(Ctx)

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <Ctx.Provider value={{ menuOpen, setMenuOpen }}>{children}</Ctx.Provider>
}
