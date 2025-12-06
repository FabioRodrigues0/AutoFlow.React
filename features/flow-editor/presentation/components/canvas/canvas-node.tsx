"use client"

import type React from "react"
import { getNodePrototype } from "../../../domain/node-registry"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { FlowNode } from "../../../domain/types"
import "../../../presentation/flow-editor.css"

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
      className="flow-node"
      style={{
        left: node.position.x,
        top: node.position.y,
        zIndex: isSelected ? 10 : 1,
      }}
    >
      <Card
        className={`flow-node-card ${isSelected ? "selected" : ""}`}
        onMouseDown={onMouseDown}
      >
        {/* Input Ports */}
        {inputPorts.map((port, index) => (
          <div
            key={port.idName}
            className="flow-port flow-port-input"
            style={{
              top: 30 + index * 25,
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
            className="flow-port flow-port-output"
            style={{
              top: 30 + index * 25,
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
          className="flow-node-header"
          style={{ backgroundColor: prototype.color }}
        >
          <h3 className="flow-node-title">{prototype.displayName}</h3>
          {node.deletable !== false && (
            <Button
              variant="ghost"
              size="icon"
              className="flow-node-delete"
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
        <CardContent className="flow-node-content">
          {prototype.fields.map((field) => (
            <div key={field.idName} className="flow-field">
              {field.displayName && (
                <label className="flow-field-label">{field.displayName}</label>
              )}
              <div className="flow-field-value">
                {field.visualizerBuilder(node.data[field.idName] ?? field.defaultData)}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
