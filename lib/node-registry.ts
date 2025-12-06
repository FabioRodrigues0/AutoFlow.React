// This file has been moved to features/flow-editor/domain/node-registry.ts
// Import from there instead

import {
  registerNodePrototype,
  getNodePrototype,
  getAllNodePrototypes,
  PORT_STYLES,
  NODE_COLORS,
  type PortPrototype,
  type FieldPrototype,
  type NodePrototype
} from "@/features/flow-editor/domain/node-registry"

// Re-export everything for backward compatibility
export {
  registerNodePrototype,
  getNodePrototype,
  getAllNodePrototypes,
  PORT_STYLES,
  NODE_COLORS,
  type PortPrototype,
  type FieldPrototype,
  type NodePrototype
}
