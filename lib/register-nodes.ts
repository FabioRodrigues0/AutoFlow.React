import { registerNodePrototype } from "./node-registry"
import {
  triggerNodePrototype,
  actionNodePrototype,
  conditionNodePrototype,
  delayNodePrototype,
  flowNodePrototype,
  randomNodePrototype,
} from "./node-prototypes.tsx"

export function registerAllNodes() {
  registerNodePrototype(triggerNodePrototype)
  registerNodePrototype(actionNodePrototype)
  registerNodePrototype(conditionNodePrototype)
  registerNodePrototype(delayNodePrototype)
  registerNodePrototype(flowNodePrototype)
  registerNodePrototype(randomNodePrototype)
}