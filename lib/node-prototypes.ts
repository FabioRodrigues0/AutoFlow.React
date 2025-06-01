import { type NodePrototype, type FieldPrototype, PORT_STYLES, NODE_COLORS } from "./node-registry"

// Field Visualizers
const TextVisualizer = (data: string) => (
  <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{data || "Sem descrição"}</span>
)

const ItemListVisualizer = (data: any[]) => (
  <span className="text-sm text-gray-700 dark:text-gray-300">{data?.length || 0} items</span>
)

const NumberVisualizer = (data: number) => <span className="text-sm text-gray-700 dark:text-gray-300">{data}</span>

const SelectVisualizer = (data: string) => (
  <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">{data}</span>
)

// Field Prototypes Reutilizáveis
const descriptionField: FieldPrototype = {
  idName: "description",
  dataType: "string",
  defaultData: "Descrição Simples",
  displayName: "Descrição",
  visualizerBuilder: TextVisualizer,
}

const itemsField: FieldPrototype = {
  idName: "items",
  dataType: "array",
  defaultData: [],
  displayName: "Items",
  visualizerBuilder: ItemListVisualizer,
}

const delayValueField: FieldPrototype = {
  idName: "delay_value",
  dataType: "number",
  defaultData: 1,
  displayName: "Valor",
  visualizerBuilder: NumberVisualizer,
}

const metricDelayField: FieldPrototype = {
  idName: "metric_delay",
  dataType: "string",
  defaultData: "sec",
  displayName: "Unidade",
  visualizerBuilder: SelectVisualizer,
}

const actionTypeField: FieldPrototype = {
  idName: "action_type",
  dataType: "string",
  defaultData: "tag",
  displayName: "Tipo",
  visualizerBuilder: SelectVisualizer,
}

const operationField: FieldPrototype = {
  idName: "operation",
  dataType: "string",
  defaultData: "and",
  displayName: "Operação",
  visualizerBuilder: SelectVisualizer,
}

const flowSourceField: FieldPrototype = {
  idName: "flow_source",
  dataType: "string",
  defaultData: "",
  displayName: "Fluxo",
  visualizerBuilder: TextVisualizer,
}

const randomRangesField: FieldPrototype = {
  idName: "random_ranges",
  dataType: "array",
  defaultData: [{ number_start: 1, number_end: 10 }],
  displayName: "Ranges",
  visualizerBuilder: (data: any[]) => (
    <span className="text-sm text-gray-700 dark:text-gray-300">{data?.length || 0} ranges</span>
  ),
}

// Node Prototypes
export const triggerNodePrototype: NodePrototype = {
  idName: "trigger",
  displayName: "Trigger",
  description: "Node inicial do fluxo",
  color: NODE_COLORS.trigger,
  ports: [
    {
      type: "controlOutput",
      idName: "output_temp",
      displayName: "Saída",
      style: PORT_STYLES.controlOutput,
    },
  ],
  fields: [descriptionField, itemsField],
}

export const actionNodePrototype: NodePrototype = {
  idName: "action",
  displayName: "Ação",
  description: "Executa uma ação específica",
  color: NODE_COLORS.action,
  ports: [
    {
      type: "controlInput",
      idName: "input",
      displayName: "Entrada",
      style: PORT_STYLES.controlInput,
    },
    {
      type: "controlOutput",
      idName: "output",
      displayName: "Saída",
      style: PORT_STYLES.controlOutput,
    },
  ],
  fields: [actionTypeField],
}

export const conditionNodePrototype: NodePrototype = {
  idName: "condition",
  displayName: "Condição",
  description: "Avalia condições e ramifica o fluxo",
  color: NODE_COLORS.condition,
  ports: [
    {
      type: "controlInput",
      idName: "input",
      displayName: "Entrada",
      style: PORT_STYLES.controlInput,
    },
    {
      type: "controlOutput",
      idName: "true_output",
      displayName: "Verdadeiro",
      style: PORT_STYLES.controlOutput,
    },
    {
      type: "controlOutput",
      idName: "false_output",
      displayName: "Falso",
      style: PORT_STYLES.controlOutput,
    },
  ],
  fields: [operationField],
}

export const delayNodePrototype: NodePrototype = {
  idName: "delay",
  displayName: "Delay no fluxo",
  description: "Adiciona delay na execução",
  color: NODE_COLORS.delay,
  ports: [
    {
      type: "controlInput",
      idName: "input",
      displayName: "Entrada",
      style: PORT_STYLES.controlInput,
    },
    {
      type: "controlOutput",
      idName: "output",
      displayName: "Saída",
      style: PORT_STYLES.controlOutput,
    },
  ],
  fields: [delayValueField, metricDelayField],
}

export const flowNodePrototype: NodePrototype = {
  idName: "flow",
  displayName: "Conectar a Fluxo",
  description: "Conecta a outro fluxo",
  color: NODE_COLORS.flow,
  ports: [
    {
      type: "controlInput",
      idName: "input",
      displayName: "Entrada",
      style: PORT_STYLES.controlInput,
    },
    {
      type: "controlOutput",
      idName: "output",
      displayName: "Saída",
      style: PORT_STYLES.controlOutput,
    },
  ],
  fields: [flowSourceField],
}

export const randomNodePrototype: NodePrototype = {
  idName: "random",
  displayName: "Randomizer",
  description: "Gera valores aleatórios",
  color: NODE_COLORS.random,
  ports: [
    {
      type: "controlInput",
      idName: "input",
      displayName: "Entrada",
      style: PORT_STYLES.controlInput,
    },
    {
      type: "controlOutput",
      idName: "output",
      displayName: "Saída",
      style: PORT_STYLES.controlOutput,
    },
  ],
  fields: [randomRangesField],
}
