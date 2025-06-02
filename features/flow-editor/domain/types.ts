import type { Position } from "../shared/types"

export interface FlowNode {
  id: string
  type: string
  position: Position
  data: Record<string, any>
  deletable?: boolean
}

export interface FlowEdge {
  id: string
  source: string
  sourceHandle: string
  target: string
  targetHandle: string
}

export interface ConnectionPoint {
  nodeId: string
  portId: string
  position: Position
  type: "input" | "output"
}

export interface PortPrototype {
  type: "controlInput" | "controlOutput" | "dataInput" | "dataOutput"
  idName: string
  displayName?: string
  dataType?: string
  style: {
    color: string
    shape: "triangle" | "circle"
  }
}

export interface FieldPrototype {
  idName: string
  dataType: "string" | "number" | "boolean" | "array" | "object"
  defaultData: any
  displayName?: string
  visualizerBuilder: (data: any) => React.ReactNode
  onVisualizerTap?: (data: any, setData: (newData: any) => void) => void
  editorBuilder?: (props: {
    data: any
    setData: (newData: any) => void
    onClose: () => void
  }) => React.ReactNode
}

export interface NodePrototype {
  idName: string
  displayName: string
  description?: string
  color: string
  ports: PortPrototype[]
  fields: FieldPrototype[]
  onExecute?: (ports: any, fields: any, state: any) => Promise<void>
}