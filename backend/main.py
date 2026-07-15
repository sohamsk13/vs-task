from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


def is_dag(nodes: list, edges: list) -> bool:
    """Detect if the graph is a DAG using DFS cycle detection."""
    adj = {node['id']: [] for node in nodes}
    for edge in edges:
        src = edge.get('source')
        tgt = edge.get('target')
        if src in adj:
            adj[src].append(tgt)

    # 0 = unvisited, 1 = in-stack, 2 = done
    state = {node['id']: 0 for node in nodes}

    def has_cycle(node_id):
        state[node_id] = 1
        for neighbor in adj.get(node_id, []):
            if neighbor not in state:
                continue
            if state[neighbor] == 1:
                return True
            if state[neighbor] == 0 and has_cycle(neighbor):
                return True
        state[node_id] = 2
        return False

    for node in nodes:
        if state[node['id']] == 0:
            if has_cycle(node['id']):
                return False
    return True


@app.post('/pipelines/parse')
def parse_pipeline(nodes: str = Form(...), edges: str = Form(...)):
    nodes_list = json.loads(nodes)
    edges_list = json.loads(edges)

    num_nodes = len(nodes_list)
    num_edges = len(edges_list)
    dag = is_dag(nodes_list, edges_list)

    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': dag,
    }
