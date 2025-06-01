"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import type { FlowNode, FlowEdge, ConnectionPoint } from "@/lib/types"
import { CanvasNode } from "./canvas-node"
import { ConnectionLine } from "./connection-line"

interface AutoflowCanvasProps {
  nodes: FlowNode[]
  edges: FlowEdge[]
  selectedNode: FlowNode | null
  onNodeSelect: (node: FlowNode | null) => void
  onNodePositionChange: (nodeId: string, position: { x: number; y: number }) => void
  onNodeDelete: (nodeId: string) => void
  onEdgeAdd: (edge: FlowEdge) => void
}

export function AutoflowCanvas({
  nodes,
  edges,
  selectedNode,
  onNodeSelect,
  onNodePositionChange,
  onNodeDelete,
  onEdgeAdd,
}: AutoflowCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [dragState, setDragState] = useState<{
    isDragging: boolean
    nodeId: string | null
    offset: { x: number; y: number }
  }>({
    isDragging: false,
    nodeId: null,
    offset: { x: 0, y: 0 },
  })

  const [connectionState, setConnectionState] = useState<{
    isConnecting: boolean
    startPoint: ConnectionPoint | null
    currentPosition: { x: number; y: number } | null
  }>({
    isConnecting: false,
    startPoint: null,
    currentPosition: null,
  })

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, nodeId: string) => {
      e.stopPropagation()
      const node = nodes.find((n) => n.id === nodeId)
      if (!node) return

      onNodeSelect(node)

      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      setDragState({
        isDragging: true,
        nodeId,
        offset: {
          x: e.clientX - rect.left - node.position.x,
          y: e.clientY - rect.top - node.position.y,
        },
      })
    },
    [nodes, onNodeSelect],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      const currentPos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }

      if (dragState.isDragging && dragState.nodeId) {
        const newPosition = {
          x: currentPos.x - dragState.offset.x,
          y: currentPos.y - dragState.offset.y,
        }
        onNodePositionChange(dragState.nodeId, newPosition)
      }

      if (connectionState.isConnecting) {
        setConnectionState((prev) => ({
          ...prev,
          currentPosition: currentPos,
        }))
      }
    },
    [dragState, connectionState, onNodePositionChange],
  )

  const handleMouseUp = useCallback(() => {
    setDragState({
      isDragging: false,
      nodeId: null,
      offset: { x: 0, y: 0 },
    })
  }, [])

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === canvasRef.current) {
        onNodeSelect(null)
      }
    },
    [onNodeSelect],
  )

  const handlePortClick = useCallback(
    (nodeId: string, portId: string, portType: "input" | "output", position: { x: number; y: number }) => {
      if (!connectionState.isConnecting) {
        // Start connection
        if (portType === "output") {
          setConnectionState({
            isConnecting: true,
            startPoint: { nodeId, portId, position, type: portType },
            currentPosition: position,
          })
        }
      } else {
        // Complete connection
        if (portType === "input" && connectionState.startPoint) {
          const newEdge: FlowEdge = {
            id: `edge-${Date.now()}`,
            source: connectionState.startPoint.nodeId,
            sourceHandle: connectionState.startPoint.portId,
            target: nodeId,
            targetHandle: portId,
          }
          onEdgeAdd(newEdge)
        }

        setConnectionState({
          isConnecting: false,
          startPoint: null,
          currentPosition: null,
        })
      }
    },
    [connectionState, onEdgeAdd],
  )

  return (
    <div
      ref={canvasRef}
      className="w-full h-full bg-gray-50 dark:bg-gray-900 relative overflow-hidden cursor-default"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onClick={handleCanvasClick}
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            radial-gradient(circle, #666 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      />

      {/* Edges */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {edges.map((edge) => {
          const sourceNode = nodes.find((n) => n.id === edge.source)
          const targetNode = nodes.find((n) => n.id === edge.target)
          if (!sourceNode || !targetNode) return null

          return (
            <ConnectionLine
              key={edge.id}
              start={{
                x: sourceNode.position.x + 200, // Node width
                y: sourceNode.position.y + 40, // Approximate port position
              }}
              end={{
                x: targetNode.position.x,
                y: targetNode.position.y + 40,
              }}
            />
          )
        })}

        {/* Active connection line */}
        {connectionState.isConnecting && connectionState.startPoint && connectionState.currentPosition && (
          <ConnectionLine start={connectionState.startPoint.position} end={connectionState.currentPosition} />
        )}
      </svg>

      {/* Nodes */}
      {nodes.map((node) => (
        <CanvasNode
          key={node.id}
          node={node}
          isSelected={selectedNode?.id === node.id}
          onMouseDown={(e) => handleMouseDown(e, node.id)}
          onPortClick={handlePortClick}
          onDelete={() => onNodeDelete(node.id)}
        />
      ))}
    </div>
  )
}
