"use client"

import { useState } from "react"
import { getNodePrototype } from "@/lib/node-registry"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X } from "lucide-react"
import type { FlowNode } from "@/lib/types"

interface ConfigPanelProps {
  node: FlowNode
  onUpdateNode: (nodeId: string, newData: any) => void
  onClose: () => void
}

export function ConfigPanel({ node, onUpdateNode, onClose }: ConfigPanelProps) {
  const prototype = getNodePrototype(node.type)
  const [localData, setLocalData] = useState(node.data)

  if (!prototype) {
    return null
  }

  const handleFieldChange = (fieldId: string, value: any) => {
    const newData = { ...localData, [fieldId]: value }
    setLocalData(newData)
    onUpdateNode(node.id, newData)
  }

  const renderFieldEditor = (field: any) => {
    const value = localData[field.idName] ?? field.defaultData

    switch (field.dataType) {
      case "string":
        if (field.idName === "action_type") {
          return (
            <Select value={value} onValueChange={(val) => handleFieldChange(field.idName, val)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tag">Tag</SelectItem>
                <SelectItem value="click">Click</SelectItem>
                <SelectItem value="navigate">Navigate</SelectItem>
                <SelectItem value="wait">Wait</SelectItem>
              </SelectContent>
            </Select>
          )
        }

        if (field.idName === "operation") {
          return (
            <Select value={value} onValueChange={(val) => handleFieldChange(field.idName, val)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="and">AND</SelectItem>
                <SelectItem value="or">OR</SelectItem>
                <SelectItem value="not">NOT</SelectItem>
              </SelectContent>
            </Select>
          )
        }

        if (field.idName === "metric_delay") {
          return (
            <Select value={value} onValueChange={(val) => handleFieldChange(field.idName, val)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sec">Segundos</SelectItem>
                <SelectItem value="min">Minutos</SelectItem>
                <SelectItem value="hour">Horas</SelectItem>
              </SelectContent>
            </Select>
          )
        }

        return (
          <Input
            value={value}
            onChange={(e) => handleFieldChange(field.idName, e.target.value)}
            placeholder={field.displayName}
          />
        )

      case "number":
        return (
          <Input
            type="number"
            value={value}
            onChange={(e) => handleFieldChange(field.idName, Number.parseInt(e.target.value) || 0)}
            placeholder={field.displayName}
          />
        )

      case "array":
        return (
          <div className="space-y-2">
            <div className="text-sm text-gray-600">{value?.length || 0} items</div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                // Simplified array editor - in real app would open modal
                const newItem =
                  field.idName === "items"
                    ? { tabName: "New Tab", itemName: "New Item" }
                    : { number_start: 1, number_end: 10 }
                handleFieldChange(field.idName, [...(value || []), newItem])
              }}
            >
              Adicionar Item
            </Button>
          </div>
        )

      default:
        return <div>Tipo não suportado: {field.dataType}</div>
    }
  }

  return (
    <Card className="w-80 h-full rounded-none border-l">
      <CardHeader className="flex flex-row items-center justify-between">
        <h2 className="text-lg font-semibold">Configurações</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[calc(100vh-120px)]">
          <div className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">Tipo do Node</Label>
              <div className="mt-1 p-2 bg-gray-100 rounded text-sm">{prototype.displayName}</div>
            </div>

            {prototype.fields.map((field) => (
              <div key={field.idName}>
                <Label className="text-sm font-medium text-gray-700">{field.displayName || field.idName}</Label>
                <div className="mt-1">{renderFieldEditor(field)}</div>
              </div>
            ))}

            <div className="pt-4 border-t">
              <Label className="text-sm font-medium text-gray-700">Informações</Label>
              <div className="mt-2 text-xs text-gray-500">
                <div>ID: {node.id}</div>
                <div>
                  Posição: {Math.round(node.position.x)}, {Math.round(node.position.y)}
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
