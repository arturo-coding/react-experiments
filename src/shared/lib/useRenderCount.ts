import { useRef, useEffect } from 'react';

// Educational hook to count how many times a component renders.
// We use useRef to maintain the value between renders without triggering new renders.
export function useRenderCount() {
    // Initialize counter at 1 (the first render)
    const renderCount = useRef(1);

    // useEffect runs AFTER each render (with no dependencies)
    useEffect(() => {
        // Increment the counter. Since it's a mutation on .current,
        // it DOES NOT cause an additional re-render, breaking infinite loops.
        renderCount.current += 1;
    });

    // Return the current value to be shown in the UI
    return renderCount.current;
}
