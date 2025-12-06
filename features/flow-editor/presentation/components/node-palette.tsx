"use client"
import { getAllNodePrototypes } from "../../domain/node-registry"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

interface NodePaletteProps {
  onAddNode: (nodeType: string, position: { x: number; y: number }) => void
}

export function NodePalette({ onAddNode }: NodePaletteProps) {
  const prototypes = getAllNodePrototypes()

  const handleAddNode = (nodeType: string) => {
    // Posição aleatória para novos nodes
    const position = {
      x: Math.random() * 400 + 100,
      y: Math.random() * 400 + 100,
    }
    onAddNode(nodeType, position)
  }

  return (
    <Card className="w-64 h-full rounded-none border-r">
      <CardHeader>
        <h2 className="text-lg font-semibold">Nodes</h2>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[calc(100vh-80px)]">
          <div className="p-4 space-y-2">
            {prototypes.map((prototype) => (
              <Button
                key={prototype.idName}
                variant="outline"
                className="w-full justify-start h-auto p-3 flex-col items-start"
                onClick={() => handleAddNode(prototype.idName)}
                disabled={prototype.idName === "trigger"} // Trigger só pode existir um
              >
                <div className="w-4 h-4 rounded mb-1" style={{ backgroundColor: prototype.color }} />
                <div className="text-left">
                  <div className="font-medium text-sm">{prototype.displayName}</div>
                  {prototype.description && <div className="text-xs text-gray-500 mt-1">{prototype.description}</div>}
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
