"use client"
import { Handle, Position, type NodeProps } from "reactflow"
import { getNodePrototype } from "../../../domain/node-registry"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import "../../../presentation/flow-editor.css"

export function AutoflowNode({ data, selected }: NodeProps) {
  const prototype = getNodePrototype(data.nodeType)

  if (!prototype) {
    return <div>Node type not found: {data.nodeType}</div>
  }

  const getHandlePosition = (index: number, total: number, isInput: boolean) => {
    if (total === 1) return isInput ? Position.Left : Position.Right

    const spacing = 60 / (total - 1)
    const offset = -30 + index * spacing
    return isInput ? Position.Left : Position.Right
  }

  const inputPorts = prototype.ports.filter((p) => p.type.includes("Input"))
  const outputPorts = prototype.ports.filter((p) => p.type.includes("Output"))

  return (
    <Card
      className={`flow-node-card ${selected ? "selected" : ""}`}
      style={{
        backgroundColor: prototype.color,
        opacity: selected ? 1 : 0.9,
      }}
    >
      {/* Input Handles */}
      {inputPorts.map((port, index) => (
        <Handle
          key={port.idName}
          type="target"
          position={Position.Left}
          id={port.idName}
          style={{
            backgroundColor: port.style.color,
            width: 12,
            height: 12,
            borderRadius: port.style.shape === "circle" ? "50%" : "0",
            transform: port.style.shape === "triangle" ? "rotate(45deg)" : "none",
            top: `${30 + index * 25}px`,
          }}
        />
      ))}

      {/* Output Handles */}
      {outputPorts.map((port, index) => (
        <Handle
          key={port.idName}
          type="source"
          position={Position.Right}
          id={port.idName}
          style={{
            backgroundColor: port.style.color,
            width: 12,
            height: 12,
            borderRadius: port.style.shape === "circle" ? "50%" : "0",
            transform: port.style.shape === "triangle" ? "rotate(45deg)" : "none",
            top: `${30 + index * 25}px`,
          }}
        />
      ))}

      <CardHeader className="flow-node-header">
        <h3 className="flow-node-title">{prototype.displayName}</h3>
      </CardHeader>

      <CardContent className="flow-node-content">
        {prototype.fields.map((field) => (
          <div key={field.idName} className="flow-field">
            {field.displayName && (
              <label className="flow-field-label">{field.displayName}</label>
            )}
            <div className="flow-field-value">{field.visualizerBuilder(data[field.idName])}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
