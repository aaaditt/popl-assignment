# POPL Assignment - Problem 4 (Python) - Group 999
# Topological sort of a course-prerequisite DAG using Kahn's algorithm (BFS).
#
# Run: python3 group999.py < input.txt > output.txt
#
# Input format (read from standard input):
#   line 1          : number of nodes N
#   next N lines    : <short name> <full course name>
#   next line       : number of edges M
#   next M lines    : <from> <to>     (from is a prerequisite of to)
#
# The result goes to standard output (output.txt).
# The execution time goes to standard error, so it shows in the terminal
# and output.txt stays clean.

import sys
import time
from collections import deque


def read_graph():
    lines = [line.strip() for line in sys.stdin if line.strip() != ""]
    pos = 0

    n = int(lines[pos])
    pos += 1
    nodes = []          # short names, in input order
    full_name = {}      # short name -> full course name
    for _ in range(n):
        short, name = lines[pos].split(maxsplit=1)
        nodes.append(short)
        full_name[short] = name
        pos += 1

    m = int(lines[pos])
    pos += 1
    edges = []
    for _ in range(m):
        u, v = lines[pos].split()
        edges.append((u, v))
        pos += 1

    return nodes, full_name, edges


def kahn_topological_sort(nodes, edges):
    # Build adjacency list and in-degree count for every node
    adj = {node: [] for node in nodes}
    in_degree = {node: 0 for node in nodes}
    for u, v in edges:
        adj[u].append(v)
        in_degree[v] += 1

    # Start with every node that has no prerequisites
    queue = deque()
    for node in nodes:
        if in_degree[node] == 0:
            queue.append(node)

    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        # "Remove" u from the graph: each neighbour loses one prerequisite
        for v in adj[u]:
            in_degree[v] -= 1
            if in_degree[v] == 0:
                queue.append(v)

    # If some node was never added, the graph has a cycle
    if len(order) != len(nodes):
        return None
    return order


def main():
    nodes, full_name, edges = read_graph()

    start = time.perf_counter()
    order = kahn_topological_sort(nodes, edges)
    end = time.perf_counter()

    print("Topological Sort using Kahn's Algorithm (BFS-based)")
    print("Number of nodes (courses):", len(nodes))
    print("Number of edges (prerequisites):", len(edges))
    print()
    print("Courses:")
    for i, node in enumerate(nodes, start=1):
        print(f"{i}. {full_name[node]} ({node})")
    print()
    print("Prerequisites (from --> to):")
    for i, (u, v) in enumerate(edges, start=1):
        print(f"{i}. {u} --> {v}")
    print()

    if order is None:
        print("The graph has a cycle, so no topological order exists.")
    else:
        print("Final Linear Topological Order String:")
        print(" --> ".join(order))

    micros = (end - start) * 1000000
    print(f"Execution time: {micros:.2f} microseconds", file=sys.stderr)


main()
