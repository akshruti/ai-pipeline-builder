import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });
            const data = await response.json();
            alert(`Pipeline Analysis:\n\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? 'Yes ✅' : 'No ❌'}`);
        } catch (error) {
            alert('Backend not connected! Start the backend server.');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px' }}>
            <button 
                onClick={handleSubmit}
                className="submit-button"
            >
                Submit Pipeline
            </button>
        </div>
    );
};