import React, { useState } from "react";
import {
  LayoutGrid,
  Terminal,
  GitBranch,
  Package,
  Database,
  Settings,
  ChevronsLeft,
  CircleUser,
  Gamepad2,
  Boxes,
} from "lucide-react";

const NAV_SECTIONS = [
  {
    label: "Trabajo",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
      { id: "api", label: "DealershipRun API", icon: Terminal },
      { id: "shop", label: "GAMESHOP", icon: Gamepad2 },
      { id: "repos", label: "Repositorios", icon: GitBranch },
    ],
  },
  {
    label: "Recursos",
    items: [
      { id: "packages", label: "Paquetes", icon: Package },
      { id: "db", label: "Base de datos", icon: Database },
      { id: "inventory", label: "Inventario", icon: Boxes },
    ],
  },
];

export default function Navbar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-[#0B0D12] font-sans">
      <nav
        className={`${
          collapsed ? "w-[4.5rem]" : "w-64"
        } transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] bg-[#12151B] border-r border-[#22262F] flex flex-col overflow-hidden shrink-0`}
      >
        {/* Header / brand */}
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "justify-between px-4"
          } py-[1.1rem] border-b border-[#22262F] min-h-14`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-[1.6rem] h-[1.6rem] rounded-md bg-gradient-to-br from-[#00D9B5] to-[#0091AD] shrink-0" />
              <span className="text-[#E7EAF0] font-mono text-[0.85rem] font-semibold tracking-tight whitespace-nowrap">
                crazydev@root
              </span>
            </div>
          )}
          {collapsed && (
            <div className="w-[1.6rem] h-[1.6rem] rounded-md bg-gradient-to-br from-[#00D9B5] to-[#0091AD]" />
          )}
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expandir navegación" : "Contraer navegación"}
          aria-expanded={!collapsed}
          className={`group flex items-center ${
            collapsed ? "justify-center" : "justify-start"
          } gap-2 m-3 px-3 py-2 bg-[#1A1E27] border border-[#262B36] hover:border-[#00D9B5] rounded-lg text-[#8A93A3] hover:text-[#00D9B5] cursor-pointer text-xs font-mono transition-colors`}
        >
          <ChevronsLeft
            size={16}
            className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              collapsed ? "rotate-180" : "rotate-0"
            }`}
          />
          {!collapsed && <span>contraer</span>}
        </button>

        {/* Nav sections */}
        <div className="flex-1 overflow-y-auto px-3 py-1">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label} className="mb-5">
              <div className="h-6 flex items-center pl-2">
                {!collapsed ? (
                  <span className="text-[0.68rem] font-mono text-[#4B5261] uppercase tracking-wider">
                    {section.label}
                  </span>
                ) : (
                  <div className="w-5 h-px bg-[#262B36] mx-auto" />
                )}
              </div>

              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActive(item.id)}
                    title={collapsed ? item.label : undefined}
                    className={`relative flex items-center ${
                      collapsed ? "justify-center py-2.5" : "justify-start py-2 px-2.5"
                    } gap-3 w-full mb-1 rounded-md border-none cursor-pointer text-[0.82rem] text-left transition-colors ${
                      isActive
                        ? "bg-[#1B2229] text-[#00D9B5] font-semibold"
                        : "bg-transparent text-[#9096A3] font-medium hover:bg-[#161A22]"
                    }`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-[15%] bottom-[15%] w-[3px] rounded-r-[3px] bg-[#00D9B5] shadow-[0_0_8px_#00D9B5]" />
                    )}
                    <Icon size={17} className="shrink-0" />
                    {!collapsed && (
                      <span className="whitespace-nowrap">{item.label}</span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer / user */}
        <div
          className={`border-t border-[#22262F] flex items-center ${
            collapsed ? "justify-center py-3" : "justify-start p-3"
          } gap-2.5`}
        >
          <CircleUser size={22} className="text-[#6B7280] shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <div className="text-[#E7EAF0] text-[0.8rem] font-semibold whitespace-nowrap">
                Carlos Pedroza
              </div>
              <div className="text-[#5B6270] text-[0.7rem] font-mono">
                backend dev
              </div>
            </div>
          )}
          <Settings
            size={16}
            className={`text-[#4B5261] shrink-0 ${collapsed ? "" : "ml-auto"}`}
          />
        </div>
      </nav>

      {/* Content area (demo only) */}
      <main className="flex-1 p-10 text-[#5B6270] font-mono text-[0.85rem]">
        <p className="text-[#8A93A3]">
          // contenido de la página — la navbar se contrae con el botón de
          arriba
        </p>
      </main>
    </div>
  );
}