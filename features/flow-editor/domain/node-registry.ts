import type { NodePrototype } from "./types"

// Registry
const nodeRegistry = new Map<string, NodePrototype>()

export function registerNodePrototype(prototype: NodePrototype) {
  nodeRegistry.set(prototype.idName, prototype)
}

export function getNodePrototype(idName: string): NodePrototype | undefined {
  return nodeRegistry.get(idName)
}

export function getAllNodePrototypes(): NodePrototype[] {
  return Array.from(nodeRegistry.values())
}

// Port Styles (mantendo consistência com Flutter)
export const PORT_STYLES = {
  controlInput: { color: "#2196F3", shape: "triangle" as const }, // azul
  controlOutput: { color: "#4CAF50", shape: "triangle" as const }, // verde
  dataInput: { color: "#9C27B0", shape: "circle" as const }, // roxo
  dataOutput: { color: "#FF9800", shape: "circle" as const }, // laranja
}

// Node Colors (mantendo consistência com Flutter)
export const NODE_COLORS = {
  trigger: "#90EE90", // lightGreen
  action: "#704599", // roxo
  condition: "#ffeca7", // amarelo
  delay: "#ff8c00", // laranja
  flow: "#565656", // cinza
  random: "#50d0c3", // azul-verde
}