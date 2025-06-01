export interface FlowNode {
  id: string
  type: string
  position: { x: number; y: number }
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
  position: { x: number; y: number }
  type: "input" | "output"
}
