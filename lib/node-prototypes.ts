// This file has been moved to features/flow-editor/domain/node-prototypes.tsx
// Import from there instead

import { registerNodePrototype } from "./node-registry"
import {
  triggerNodePrototype,
  actionNodePrototype,
  conditionNodePrototype,
  delayNodePrototype,
  flowNodePrototype,
  randomNodePrototype,
} from "@/features/flow-editor/domain/node-prototypes"

// Re-export the node prototypes for backward compatibility
export {
  triggerNodePrototype,
  actionNodePrototype,
  conditionNodePrototype,
  delayNodePrototype,
  flowNodePrototype,
  randomNodePrototype,
}
