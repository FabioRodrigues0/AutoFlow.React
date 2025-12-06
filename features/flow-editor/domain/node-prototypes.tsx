import {type NodePrototype, type FieldPrototype, PORT_STYLES, NODE_COLORS} from "./node-registry"
import {className} from "postcss-selector-parser";
import {useState, useEffect} from "react";
import {Button} from "@/components/ui/button"
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose
} from "@/components/ui/dialog"
import {Tabs, TabsList, TabsContent, TabsTrigger} from "@/components/ui/tabs";
import {Card, CardContent, CardTitle} from "@/components/ui/card";
// Field Visualizers
const TextVisualizer = (data: string) => (
    <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{data || "Sem descrição"}</span>
)

const ItemListVisualizer = (data: any[]) => {
    // Create a copy of the data array to avoid mutating the original
    const [items, setItems] = useState<any[]>(data || []);
    const [open, setOpen] = useState(false);

    // Function to add an item to the list
    const addItem = (item: any) => {
        setItems([...items, item]);
        setOpen(false); // Close the dialog after selection
    };

    // Automatically open the dialog when there are no items selected
    useEffect(() => {
        if (items.length === 0) {
            setOpen(true);
        }
    }, [items]);

    return (
        <div className="flex flex-col gap-2">
            {items && items.length > 0 ? (
                <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                    {items.map((item, index) => (
                        <li key={index} className="truncate">
                            <span className="text-xs text-gray-500 dark:text-gray-400 mr-1">{item.type}:</span>
                            {item.name || item.title || item.label || `Item ${index + 1}`}
                        </li>
                    ))}
                </ul>
            ) : (
                <span className="text-sm text-gray-500 dark:text-gray-400 italic">Nenhum item selecionado</span>
            )}

            <Dialog 
                open={open} 
                onOpenChange={(newOpen) => {
                    // Only allow closing if items are selected
                    if (!newOpen && items.length === 0) {
                        return; // Prevent closing
                    }
                    setOpen(newOpen);
                }}
            >
                <DialogTrigger asChild>
                    <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 w-full text-xs"
                    >
                        Selecionar Items
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[800px]">
                    <DialogHeader>
                        <DialogTitle>Selecionar Items</DialogTitle>
                        <DialogDescription>
                            Escolha os items que deseja adicionar.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col md:flex-row gap-4 mt-4">
                        <Tabs defaultValue="tempural" orientation="vertical" className="w-full">
                            <div className="flex flex-col md:flex-row w-full">
                                <TabsList className="flex flex-row md:flex-col h-auto justify-start w-full md:w-1/4">
                                    <TabsTrigger value="tempural"
                                                className="w-full text-left justify-start">Tempural</TabsTrigger>
                                    <TabsTrigger value="pipeline"
                                                className="w-full text-left justify-start">Pipeline</TabsTrigger>
                                </TabsList>

                                <div className="w-full md:w-3/4 overflow-y-auto max-h-[400px]">
                                    <TabsContent value="tempural" className="mt-0 space-y-4">
                                        <Card
                                            className="m-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            onClick={() => addItem({name: "Diario", type: "tempural"})}
                                        >
                                            <div className="p-4">
                                                <CardTitle className="text-base">Diario</CardTitle>
                                                <CardContent className="p-0 pt-2">Ocorre num dia expecifico</CardContent>
                                            </div>
                                        </Card>
                                        <Card
                                            className="m-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            onClick={() => addItem({name: "Semanal", type: "tempural"})}
                                        >
                                            <div className="p-4">
                                                <CardTitle className="text-base">Semanal</CardTitle>
                                                <CardContent className="p-0 pt-2">Ocorre num dia da semana
                                                    expecifico</CardContent>
                                            </div>
                                        </Card>
                                        <Card
                                            className="m-1 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                                            onClick={() => addItem({name: "Mensal", type: "tempural"})}
                                        >
                                            <div className="p-4">
                                                <CardTitle className="text-base">Mensal</CardTitle>
                                                <CardContent className="p-0 pt-2">Ocorre todos os meses num dia
                                                    expecifico</CardContent>
                                            </div>
                                        </Card>
                                    </TabsContent>
                                    <TabsContent value="pipeline" className="mt-0">
                                        <div className="p-4 text-center text-gray-500">
                                            Conteúdo da aba Pipeline
                                        </div>
                                    </TabsContent>
                                </div>
                            </div>
                        </Tabs>
                    </div>
                    <DialogFooter className="mt-4">
                        <Button 
                            type="button" 
                            onClick={() => setOpen(false)}
                            disabled={items.length === 0}
                        >
                            {items.length === 0 ? "Selecione pelo menos um item" : "Fechar"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}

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
    defaultData: [{number_start: 1, number_end: 10}],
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
