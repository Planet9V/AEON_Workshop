"use client";

import { useState, useEffect, useCallback } from 'react';
import ReactFlow, {
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
} from 'reactflow';
import 'reactflow/dist/style.css';

const API_URL = 'http://localhost:3001/api/canvas';

export function ThreatCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const nodesResponse = await fetch(`${API_URL}/nodes`);
        const nodesData = await nodesResponse.json();
        setNodes(nodesData);

        const edgesResponse = await fetch(`${API_URL}/edges`);
        const edgesData = await edgesResponse.json();
        setEdges(edgesData);
      } catch (error) {
        console.error('Failed to fetch canvas data:', error);
      }
    }

    fetchData();
  }, [setNodes, setEdges]);

  const onConnect = useCallback(
    (params) => {
      const newEdge = { ...params, id: `e${params.source}-${params.target}` };
      fetch(`${API_URL}/edges`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEdge),
      })
        .then(response => response.json())
        .then(savedEdge => setEdges((eds) => addEdge(savedEdge, eds)))
        .catch(error => console.error('Failed to save new edge:', error));
    },
    [setEdges]
  );

  return (
    <div style={{ width: '100%', height: '80vh' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
      >
        <Controls />
        <MiniMap />
        <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
      </ReactFlow>
    </div>
  );
}
