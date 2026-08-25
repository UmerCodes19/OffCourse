import { memo } from 'react'
import { Handle, Position, NodeProps } from '@xyflow/react'

export interface CustomNodeData extends Record<string, unknown> {
  label: string
  level: number
  direction?: 'TB' | 'LR'
  metadata?: {
    level: number
    chunkIds: string[]
    keywords?: string[]
  }
}

function CustomNode({ data, sourcePosition, targetPosition }: NodeProps) {
  const nodeData = data as CustomNodeData
  const level = nodeData.level || 0

  // Chart-token styling based on depth hierarchy
  const getNodeStyle = (level: number) => {
    const baseStyle = {
      padding: '10px 18px',
      borderRadius: '12px',
      fontSize: '13px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      minWidth: '120px',
      maxWidth: '260px',
      textAlign: 'center' as const,
      border: '1.5px solid',
      boxShadow: 'var(--shadow-color) 0px 2px 8px -2px',
      transition: 'all 150ms ease-out',
      cursor: 'pointer',
      lineHeight: '1.4'
    }

    switch (level) {
      case 0: // Root Node: Primary Terracotta (--chart-1)
        return {
          ...baseStyle,
          backgroundColor: 'var(--chart-1)',
          borderColor: 'var(--chart-1)',
          color: '#ffffff',
          fontWeight: 700,
          fontSize: '15px',
          padding: '14px 22px',
          boxShadow: '0 4px 14px rgba(192, 90, 44, 0.3)'
        }
      case 1: // Level 1: Warm Amber (--chart-2)
        return {
          ...baseStyle,
          backgroundColor: 'var(--chart-2)',
          borderColor: 'var(--chart-2)',
          color: '#ffffff',
          fontWeight: 600,
          fontSize: '15px'
        }
      case 2: // Level 2: Slate Blue (--chart-3)
        return {
          ...baseStyle,
          backgroundColor: 'var(--card)',
          borderColor: 'var(--chart-3)',
          color: 'var(--foreground)',
          borderWidth: '2px',
          fontWeight: 600,
          fontSize: '13px'
        }
      case 3: // Level 3: Warm Sand/Gray (--chart-4)
        return {
          ...baseStyle,
          backgroundColor: 'var(--card)',
          borderColor: 'var(--chart-4)',
          color: 'var(--foreground)',
          fontSize: '13px'
        }
      default: // Level 4+: Sage Green (--chart-5)
        return {
          ...baseStyle,
          backgroundColor: 'var(--card)',
          borderColor: 'var(--chart-5)',
          color: 'var(--muted-foreground)',
          fontSize: '13px'
        }
    }
  }

  return (
    <div style={getNodeStyle(level)} className="hover:scale-105 hover:shadow-md transition-transform">
      <Handle
        type="target"
        position={targetPosition || Position.Left}
        style={{ opacity: 0 }}
        isConnectable={false}
      />
      <span className="block truncate">{nodeData.label}</span>
      <Handle
        type="source"
        position={sourcePosition || Position.Right}
        style={{ opacity: 0 }}
        isConnectable={false}
      />
    </div>
  )
}

export default memo(CustomNode)
