"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Moon, Sun, Save, Undo, Redo, FileText, Download, Upload } from "lucide-react"

interface HeaderNavProps {
  flowName: string
  onFlowNameChange: (name: string) => void
  isDarkMode: boolean
  onToggleTheme: () => void
  onUndo: () => void
  onRedo: () => void
  onSave: () => void
  onNew: () => void
  canUndo: boolean
  canRedo: boolean
}

export function HeaderNav({
  flowName,
  onFlowNameChange,
  isDarkMode,
  onToggleTheme,
  onUndo,
  onRedo,
  onSave,
  onNew,
  canUndo,
  canRedo,
}: HeaderNavProps) {
  return (
    <header className="h-14 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 flex items-center px-4 gap-4">
      {/* Logo/Brand */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">AF</span>
        </div>
        <span className="font-semibold text-lg">Autoflow</span>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Flow Name */}
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-muted-foreground" />
        <Input
          value={flowName}
          onChange={(e) => onFlowNameChange(e.target.value)}
          className="w-48 h-8"
          placeholder="Nome do fluxo"
        />
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* File Actions */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onNew}>
          <FileText className="h-4 w-4 mr-1" />
          Novo
        </Button>
        <Button variant="ghost" size="sm">
          <Upload className="h-4 w-4 mr-1" />
          Abrir
        </Button>
        <Button variant="ghost" size="sm" onClick={onSave}>
          <Download className="h-4 w-4 mr-1" />
          Exportar
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Edit Actions */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" onClick={onUndo} disabled={!canUndo}>
          <Undo className="h-4 w-4 mr-1" />
          Desfazer
        </Button>
        <Button variant="ghost" size="sm" onClick={onRedo} disabled={!canRedo}>
          <Redo className="h-4 w-4 mr-1" />
          Refazer
        </Button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Theme Toggle */}
      <Button variant="ghost" size="sm" onClick={onToggleTheme}>
        {isDarkMode ? <Sun className="h-4 w-4 mr-1" /> : <Moon className="h-4 w-4 mr-1" />}
        {isDarkMode ? "Claro" : "Escuro"}
      </Button>

      {/* Save Button */}
      <Button onClick={onSave} size="sm">
        <Save className="h-4 w-4 mr-1" />
        Salvar
      </Button>
    </header>
  )
}
