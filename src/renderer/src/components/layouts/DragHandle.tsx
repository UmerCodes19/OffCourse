import { ReactElement } from 'react'

export interface DragHandleProps {
  onMouseDown: () => void
}

export default function DragHandle({ onMouseDown }: DragHandleProps): ReactElement {
  return (
    <div
      className="w-2.5 shrink-0 flex items-center justify-center cursor-col-resize group hover:bg-muted/40 transition-colors"
      onMouseDown={onMouseDown}
      style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
    >
      <div className="h-full w-px bg-border/70 group-hover:bg-primary/70 transition-colors" />
    </div>
  )
}
