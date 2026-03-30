// toolbar.js
import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
    return (
        <div style={{ padding: '10px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <DraggableNode type='customInput' label='Input' />
            <DraggableNode type='customOutput' label='Output' />
            <DraggableNode type='llm' label='LLM' />
            <DraggableNode type='text' label='Text' />
            <DraggableNode type='filter' label='Filter' />
            <DraggableNode type='math' label='Math' />
            <DraggableNode type='note' label='Note' />
            <DraggableNode type='timer' label='Timer' />
            <DraggableNode type='api' label='API Call' />
        </div>
    );
}