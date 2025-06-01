"use client"

import type React from "react"
import { getNodePrototype } from "@/lib/node-registry"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { FlowNode } from "@/lib/types"

interface CanvasNodeProps {
  node: FlowNode
  isSelected: boolean
  onMouseDown: (e: React.MouseEvent) => void
  onPortClick: (nodeId: string, portId: string, type: "input" | "output", position: { x: number; y: number }) => void
  onDelete: () => void
}

export function CanvasNode({ node, isSelected, onMouseDown, onPortClick, onDelete }: CanvasNodeProps) {
  const prototype = getNodePrototype(node.type)

  if (!prototype) {
    return (
      <div
        className="absolute bg-red-100 border border-red-300 p-2 rounded"
        style={{
          left: node.position.x,
          top: node.position.y,
        }}
      >
        Node type not found: {node.type}
      </div>
    )
  }

  const inputPorts = prototype.ports.filter((p) => p.type.includes("Input"))
  const outputPorts = prototype.ports.filter((p) => p.type.includes("Output"))

  return (
    <div
      className="absolute select-none"
      style={{
        left: node.position.x,
        top: node.position.y,
        zIndex: isSelected ? 10 : 1,
      }}
    >
      <Card
        className={`min-w-[200px] border-2 transition-all cursor-move bg-white dark:bg-gray-800 ${
          isSelected ? "border-blue-500 shadow-lg" : "border-gray-300 dark:border-gray-600"
        }`}
        onMouseDown={onMouseDown}
      >
        {/* Input Ports */}
        {inputPorts.map((port, index) => (
          <div
            key={port.idName}
            className="absolute cursor-pointer hover:scale-110 transition-transform"
            style={{
              left: -6,
              top: 30 + index * 25,
              width: 12,
              height: 12,
              backgroundColor: port.style.color,
              borderRadius: port.style.shape === "circle" ? "50%" : "0",
              transform: port.style.shape === "triangle" ? "rotate(45deg)" : "none",
            }}
            onClick={(e) => {
              e.stopPropagation()
              const rect = e.currentTarget.getBoundingClientRect()
              onPortClick(node.id, port.idName, "input", {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              })
            }}
            title={port.displayName || port.idName}
          />
        ))}

        {/* Output Ports */}
        {outputPorts.map((port, index) => (
          <div
            key={port.idName}
            className="absolute cursor-pointer hover:scale-110 transition-transform"
            style={{
              right: -6,
              top: 30 + index * 25,
              width: 12,
              height: 12,
              backgroundColor: port.style.color,
              borderRadius: port.style.shape === "circle" ? "50%" : "0",
              transform: port.style.shape === "triangle" ? "rotate(45deg)" : "none",
            }}
            onClick={(e) => {
              e.stopPropagation()
              const rect = e.currentTarget.getBoundingClientRect()
              onPortClick(node.id, port.idName, "output", {
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              })
            }}
            title={port.displayName || port.idName}
          />
        ))}

        {/* Header com cor do node */}
        <CardHeader
          className="pb-2 flex flex-row items-center justify-between rounded-t-lg"
          style={{ backgroundColor: prototype.color }}
        >
          <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{prototype.displayName}</h3>
          {node.deletable !== false && (
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-gray-600 hover:text-red-600 hover:bg-white/20"
              onClick={(e) => {
                e.stopPropagation()
                onDelete()
              }}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </CardHeader>

        {/* Content com cor comum */}
        <CardContent className="pt-0 space-y-2 bg-white dark:bg-gray-800">
          {prototype.fields.map((field) => (
            <div key={field.idName} className="flex flex-col">
              {field.displayName && (
                <label className="text-xs text-gray-600 dark:text-gray-400 mb-1">{field.displayName}</label>
              )}
              <div className="text-xs bg-gray-100 dark:bg-gray-700 rounded px-2 py-1">
                {field.visualizerBuilder(node.data[field.idName] ?? field.defaultData)}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
