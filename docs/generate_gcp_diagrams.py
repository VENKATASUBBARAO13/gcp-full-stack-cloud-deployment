from pathlib import Path

from diagrams import Diagram, Cluster, Edge, Node
from diagrams.gcp.compute import ComputeEngine
from diagrams.gcp.network import LoadBalancing, FirewallRules
from diagrams.gcp.network import VirtualPrivateCloud
from diagrams.gcp.operations import Monitoring
from diagrams.onprem.database import MySQL
from diagrams.onprem.network import Nginx
from diagrams.onprem.client import Users
from diagrams.programming.language import Python
from graphviz import Digraph

OUTPUT = Path(__file__).resolve().parent / "architecture"
OUTPUT.mkdir(parents=True, exist_ok=True)

GRAPH = {
    "fontsize": "24",
    "fontname": "Arial",
    "bgcolor": "white",
    "pad": "0.4",
    "nodesep": "0.45",
    "ranksep": "0.7",
    "splines": "polyline",
    "labelloc": "t",
    "dpi": "180"
}

NODE = {
    "fontname": "Arial",
    "fontsize": "12"
}

EDGE = {
    "fontname": "Arial",
    "fontsize": "10",
    "color": "#64748b",
    "penwidth": "1.5"
}


def resource(label, color="#4285F4"):
    return Node(
        label,
        shape="box",
        style="rounded,filled",
        fillcolor="#F1F5F9",
        color=color,
        fontcolor="#1E293B",
        width="1.9",
        height="0.8"
    )


# 01 - Main GCP Architecture

with Diagram(
    "GCP Full-Stack Cloud Deployment",
    filename=str(OUTPUT / "01-gcp-architecture"),
    direction="LR",
    show=False,
    graph_attr=GRAPH,
    node_attr=NODE,
    edge_attr=EDGE
):
    users = Users("Internet Users")

    with Cluster("Google Cloud Platform | us-central1"):

        lb = LoadBalancing(
            "Regional External\nApplication Load Balancer"
        )

        with Cluster("Custom VPC Network"):

            proxy = resource(
                "Regional Proxy\nProxy-only Subnet"
            )

            with Cluster("Frontend MIG | us-central1-f"):
                frontend = ComputeEngine(
                    "NGINX Frontend VMs\n1-3 Instances\nPort 8080"
                )

            with Cluster("Backend Compute Engine VM"):
                flask = Python("Flask API\nPort 5000")


            proxy >> Edge(
                label="HTTP :8080"
            ) >> frontend

            frontend >> Edge(
                label="Private API :5000"
            ) >> flask

        with Cluster("Managed Database"):
            mysql = MySQL("Cloud SQL for MySQL\nPort 3306")

        flask >> Edge(label="MySQL :3306") >> mysql

        lb >> proxy

    users >> Edge(label="HTTP :80") >> lb


# 02 - Network and Request Flow

with Diagram(
    "GCP Network and Request Flow",
    filename=str(OUTPUT / "02-gcp-network-flow"),
    direction="LR",
    show=False,
    graph_attr=GRAPH,
    node_attr=NODE,
    edge_attr=EDGE
):
    users = Users("Client Browser")
    lb = LoadBalancing("External HTTP\nLoad Balancer")
    health = Monitoring("HTTP Health Check")

    with Cluster("Custom VPC Network"):
        proxy = resource("Regional Proxy\nProxy-only Subnet")
        nginx = Nginx("Frontend MIG\nPort 8080")

        with Cluster("Backend VM"):
            flask = Python("Flask API\nPort 5000")


        proxy >> Edge(
            label="TCP 8080"
        ) >> nginx

        nginx >> Edge(
            label="/api | TCP 5000"
        ) >> flask

    with Cluster("Cloud SQL"):
        mysql = MySQL("MySQL 8.4\nPort 3306")

    flask >> Edge(
        label="MySQL :3306"
    ) >> mysql

    users >> Edge(label="HTTP :80") >> lb
    lb >> proxy

    health >> Edge(
        label="Health probe",
        style="dashed",
        color="#34A853"
    ) >> nginx


# 03 - MIG and Autoscaling

with Diagram(
    "Managed Instance Group and Autoscaling",
    filename=str(OUTPUT / "03-gcp-autoscaling"),
    direction="LR",
    show=False,
    graph_attr=GRAPH,
    node_attr=NODE,
    edge_attr=EDGE
):
    source = ComputeEngine("Configured\nFrontend VM")

    image = resource("Custom VM Image")
    template = resource("Instance Template")

    autoscaler = resource(
        "CPU Autoscaler\nTarget: 60%\nMin: 1 | Max: 3",
        "#34A853"
    )

    lb = LoadBalancing("Application\nLoad Balancer")
    health = Monitoring("HTTP Health Check")

    with Cluster("Zonal MIG | us-central1-f"):
        group = ComputeEngine(
            "Frontend VM Pool\n1-3 Instances\nNGINX :8080"
        )

    source >> image >> template

    template >> Edge(
        label="Provision VMs"
    ) >> group

    autoscaler >> Edge(
        label="Adjust group size",
        style="dashed",
        color="#34A853"
    ) >> group

    lb >> Edge(
        label="Distribute traffic"
    ) >> group

    health >> Edge(
        label="Probe :8080",
        style="dashed",
        color="#34A853"
    ) >> group


# 04 - Compact Deployment Workflow

workflow = Digraph("deployment")

workflow.attr(
    rankdir="TB",
    bgcolor="white",
    fontname="Arial",
    fontsize="24",
    label="GCP Infrastructure Deployment Workflow",
    labelloc="t",
    pad="0.4",
    nodesep="0.5",
    ranksep="0.65",
    splines="polyline",
    dpi="180"
)

workflow.attr(
    "node",
    shape="box",
    style="rounded,filled",
    fontname="Arial",
    fontsize="13",
    width="3.0",
    height="0.8",
    penwidth="1.5",
    fontcolor="#1E293B"
)

workflow.attr(
    "edge",
    color="#64748B",
    penwidth="1.5",
    arrowsize="0.8"
)

steps = [
    ("1", "01. Create VPC and Subnets", "#E8F0FE", "#4285F4"),
    ("2", "02. Configure Firewall Rules", "#E8F0FE", "#4285F4"),
    ("3", "03. Deploy Backend VM", "#E6F4EA", "#34A853"),
    ("4", "04. Provision Cloud SQL", "#E6F4EA", "#34A853"),
    ("5", "05. Deploy Flask API", "#E6F4EA", "#34A853"),
    ("6", "06. Deploy Frontend VM", "#FEF7E0", "#FBBC04"),
    ("7", "07. Configure NGINX and Startup", "#FEF7E0", "#FBBC04"),
    ("8", "08. Create Custom VM Image", "#E8F0FE", "#4285F4"),
    ("9", "09. Create Instance Template", "#E8F0FE", "#4285F4"),
    ("10", "10. Create MIG and Autoscaler", "#E8F0FE", "#4285F4"),
    ("11", "11. Configure Load Balancer\nand Health Checks", "#E8F0FE", "#4285F4"),
    ("12", "12. Validate HTTP 200\nand Autoscaling", "#E6F4EA", "#34A853")
]

for key, label, fill, border in steps:
    workflow.node(
        key,
        label,
        fillcolor=fill,
        color=border
    )

rows = [
    ["1", "2", "3"],
    ["6", "5", "4"],
    ["7", "8", "9"],
    ["12", "11", "10"]
]

for row in rows:
    with workflow.subgraph() as sub:
        sub.attr(rank="same")
        for key in row:
            sub.node(key)

for i in range(1, 12):
    workflow.edge(str(i), str(i + 1))

for row in rows:
    for left, right in zip(row, row[1:]):
        workflow.edge(left, right, style="invis")

workflow.render(
    filename=str(OUTPUT / "04-gcp-deployment-workflow"),
    format="png",
    cleanup=True
)

print("\nAll four improved GCP diagrams generated!")

for file in sorted(OUTPUT.glob("*.png")):
    print(f"Created: {file.name}")
