"use client"
import { Handle, Position, type NodeProps } from "reactflow"
import { getNodePrototype } from "@/lib/node-registry"
import { Card, CardHeader, CardContent } from "@/components/ui/card"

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
      className={`min-w-[200px] border-2 transition-all ${selected ? "border-blue-500 shadow-lg" : "border-gray-300"}`}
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

      <CardHeader className="pb-2">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{prototype.displayName}</h3>
      </CardHeader>

      <CardContent className="pt-0 space-y-2">
        {prototype.fields.map((field) => (
          <div key={field.idName} className="flex flex-col">
            {field.displayName && (
              <label className="text-xs text-gray-600 dark:text-gray-400 mb-1">{field.displayName}</label>
            )}
            <div className="text-xs bg-white/20 rounded px-2 py-1">{field.visualizerBuilder(data[field.idName])}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
