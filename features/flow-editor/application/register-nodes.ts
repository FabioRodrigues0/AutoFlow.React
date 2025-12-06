import { registerNodePrototype } from "../domain/node-registry"
import {
  triggerNodePrototype,
  actionNodePrototype,
  conditionNodePrototype,
  delayNodePrototype,
  flowNodePrototype,
  randomNodePrototype,
} from "../domain/node-prototypes"

export function registerAllNodes() {
  registerNodePrototype(triggerNodePrototype)
  registerNodePrototype(actionNodePrototype)
  registerNodePrototype(conditionNodePrototype)
  registerNodePrototype(delayNodePrototype)
  registerNodePrototype(flowNodePrototype)
  registerNodePrototype(randomNodePrototype)
}