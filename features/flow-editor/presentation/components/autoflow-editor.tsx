"use client"
import { useState, useCallback } from "react"
import { AutoflowCanvas } from "./canvas/autoflow-canvas"
import { NodePalette } from "./node-palette"
import { ConfigPanel } from "./config-panel"
import { HeaderNav } from "./header-nav"
import { registerAllNodes } from "../../application/register-nodes"
import { ThemeProvider } from "./theme-provider"
import type { FlowNode, FlowEdge } from "../../domain/types"
import "../flow-editor.css"

// Registrar todos os nodes
registerAllNodes()

const initialNodes: FlowNode[] = [
  {
    id: "trigger-1",
    type: "trigger",
    position: { x: 250, y: 100 },
    data: {
      description: "Trigger inicial",
      items: [],
    },
    deletable: false,
  },
]

const initialEdges: FlowEdge[] = []

export function AutoflowEditor() {
  const [nodes, setNodes] = useState<FlowNode[]>(initialNodes)
  const [edges, setEdges] = useState<FlowEdge[]>(initialEdges)
  const [selectedNode, setSelectedNode] = useState<FlowNode | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [flowName, setFlowName] = useState("Novo Fluxo")
  const [history, setHistory] = useState<{ nodes: FlowNode[]; edges: FlowEdge[] }[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const saveToHistory = useCallback(() => {
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push({ nodes: [...nodes], edges: [...edges] })
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }, [nodes, edges, history, historyIndex])

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const prevState = history[historyIndex - 1]
      setNodes(prevState.nodes)
      setEdges(prevState.edges)
      setHistoryIndex(historyIndex - 1)
    }
  }, [history, historyIndex])

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1]
      setNodes(nextState.nodes)
      setEdges(nextState.edges)
      setHistoryIndex(historyIndex + 1)
    }
  }, [history, historyIndex])

  const addNode = useCallback(
    (nodeType: string, position: { x: number; y: number }) => {
      const newNode: FlowNode = {
        id: `${nodeType}-${Date.now()}`,
        type: nodeType,
        position,
        data: {},
      }

      setNodes((nds) => [...nds, newNode])
      saveToHistory()
    },
    [saveToHistory],
  )

  const updateNodeData = useCallback((nodeId: string, newData: any) => {
    setNodes((nds) => nds.map((node) => (node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node)))
  }, [])

  const updateNodePosition = useCallback((nodeId: string, position: { x: number; y: number }) => {
    setNodes((nds) => nds.map((node) => (node.id === nodeId ? { ...node, position } : node)))
  }, [])

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId))
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
      if (selectedNode?.id === nodeId) {
        setSelectedNode(null)
      }
      saveToHistory()
    },
    [selectedNode, saveToHistory],
  )

  const addEdge = useCallback(
    (edge: FlowEdge) => {
      setEdges((eds) => [...eds, edge])
      saveToHistory()
    },
    [saveToHistory],
  )

  const exportFlow = useCallback(() => {
    const flowData = {
      flowId: `flow-${Date.now()}`,
      flowName,
      nodes: nodes.map((node) => ({
        id: node.id,
        type: node.type,
        position: node.position,
        data: node.data,
      })),
      edges: edges.map((edge) => ({
        id: edge.id,
        source: edge.source,
        sourceHandle: edge.sourceHandle,
        target: edge.target,
        targetHandle: edge.targetHandle,
      })),
    }

    console.log("Flow Export:", JSON.stringify(flowData, null, 2))
    alert("Flow exported to console!")
  }, [nodes, edges, flowName])

  const newFlow = useCallback(() => {
    setNodes(initialNodes)
    setEdges(initialEdges)
    setFlowName("Novo Fluxo")
    setSelectedNode(null)
    setHistory([])
    setHistoryIndex(-1)
  }, [])

  return (
    <ThemeProvider isDarkMode={isDarkMode}>
      <div className={`h-full w-full flex flex-col ${isDarkMode ? "dark" : ""}`}>
        {/* Header Navigation */}
        <HeaderNav
          flowName={flowName}
          onFlowNameChange={setFlowName}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode(!isDarkMode)}
          onUndo={undo}
          onRedo={redo}
          onSave={exportFlow}
          onNew={newFlow}
          canUndo={historyIndex > 0}
          canRedo={historyIndex < history.length - 1}
        />

        {/* Main Content */}
        <div className="flex-1 flex">
          {/* Node Palette */}
          <NodePalette onAddNode={addNode} />

          {/* Main Canvas */}
          <div className="flex-1 relative">
            <AutoflowCanvas
              nodes={nodes}
              edges={edges}
              selectedNode={selectedNode}
              onNodeSelect={setSelectedNode}
              onNodePositionChange={updateNodePosition}
              onNodeDelete={deleteNode}
              onEdgeAdd={addEdge}
            />
          </div>

          {/* Config Panel */}
          {selectedNode && (
            <ConfigPanel node={selectedNode} onUpdateNode={updateNodeData} onClose={() => setSelectedNode(null)} />
          )}
        </div>
      </div>
    </ThemeProvider>
  )
}
