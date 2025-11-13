const container = document.getElementById("network");
const buildBtn = document.getElementById("buildMstBtn");
const jsonInput = document.getElementById("jsonInput");
const messageArea = document.getElementById("messageArea");

const exampleInput = document.getElementById("exampleInput");
const copyExampleBtn = document.getElementById("copyExampleBtn");

const BASE_URL = "http://127.0.0.1:8081/api/mst"; 
let network = null;
let currentGraphEdges = new vis.DataSet(); 

copyExampleBtn.onclick = () => {
    const exampleText = exampleInput.value;
    jsonInput.value = exampleText; 
    messageArea.innerHTML = "<p style='color: #6a9955;'>✅ Example copied to the input field. Click **'Compute MST / Replace Edge'** to draw the graph.</p>";
    jsonInput.focus(); 
};

function drawNetwork(nodesList, edgesData, messageHTML) {
    messageArea.innerHTML = messageHTML;

    currentGraphEdges = new vis.DataSet(edgesData.map((e, index) => ({
        id: `edge-${e.from}-${e.to}`,
        from: e.from,
        to: e.to,
        label: e.label || e.weight.toString(),
        weight: e.weight,
        color: e.color || { color: '#3498DB' },
        width: e.width || 2,
        font: e.font || { multi: 'html', size: 14 }
    })));

    const nodes = nodesList.map(n => ({id: n, label: n, size: 25, color: { background: '#9B59B6', border: '#8E44AD' }}));

    const data = {
        nodes: new vis.DataSet(nodes),
        edges: currentGraphEdges
    };

    const options = { 
        edges: { arrows: { to: { enabled: false } } },
        nodes: { font: { color: '#ffffff', face: 'Arial' } } 
    };

    if (network) {
        network.destroy();
    }
    network = new vis.Network(container, data, options);

    network.on("click", handleNetworkClick);
}

function handleNetworkClick(params) {
    if (params.edges.length > 0) {
        const edgeId = params.edges[0];
        const edgeData = currentGraphEdges.get(edgeId);
        
        const edgeToRemove = {
            from: edgeData.from,
            to: edgeData.to,
            weight: edgeData.weight
        };

        try {
            const currentInput = JSON.parse(jsonInput.value);
            
            const newRequestBody = {
                ...currentInput
            };

            if (newRequestBody.graphs && newRequestBody.graphs.length > 0) {
                newRequestBody.edgeToRemove = edgeToRemove;
                
                jsonInput.value = JSON.stringify(newRequestBody, null, 2);
                
                messageArea.innerHTML = `<p style="color: ${isReplacementTask ? '#6a9955' : 'green'};">✅ Edge **${edgeData.from}-${edgeData.to}** (weight ${edgeData.weight}) selected for removal. Click **"Compute MST"**.</p>`;
                
            } else {
                messageArea.innerHTML = `<p style="color: red;">❌ Error: JSON input does not contain a valid graph.</p>`;
            }

        } catch (e) {
            messageArea.innerHTML = `<p.</p>`;
        }
    }
}


buildBtn.onclick = async () => {
    messageArea.innerHTML = "";
    try {
        const input = jsonInput.value;
        const requestBody = JSON.parse(input);

        const isReplacementTask = requestBody.edgeToRemove && requestBody.graphs;
        
        const url = isReplacementTask ? BASE_URL + "/replace" : BASE_URL;

        const response = await fetch(url, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: input
        });

        if (!response.ok) {
            const errorText = await response.text();
            alert(`Server Error: ${response.status} ${response.statusText}\n${errorText}`);
            return;
        }

        const result = await response.json();
        
        let edgesToDraw;
        let nodesList;
        let message = "";

        if (requestBody.graphs && requestBody.graphs.length > 0) {
            nodesList = requestBody.graphs[0].nodes;
        } else {
             throw new Error("Input JSON must contain 'graphs' with at least one graph.");
        }


        if (isReplacementTask) {
            edgesToDraw = result.newMst;
            
            message = `
                <h2>✅ MST Edge Replacement Result</h2>
                <p><strong>Initial MST Total Weight:</strong> ${result.initialMst.reduce((sum, e) => sum + e.weight, 0)}</p>
                <p><strong>Removed Edge:</strong> <span style="color: #C0392B;">${result.removedEdge.from}-${result.removedEdge.to} (Weight: ${result.removedEdge.weight})</span></p>
                <p><strong>Replacement Edge Found:</strong> <span style="color: #27AE60;">${result.replacementEdge.from}-${result.replacementEdge.to} (Weight: ${result.replacementEdge.weight})</span></p>
                <p><strong>New MST Total Weight:</strong> <strong>${result.newMst.reduce((sum, e) => sum + e.weight, 0)}</strong></p>
            `;
            
            const finalEdgesData = edgesToDraw.map(e => {
                const isReplacement = (e.from === result.replacementEdge.from && e.to === result.replacementEdge.to && e.weight === result.replacementEdge.weight) ||
                                      (e.from === result.replacementEdge.to && e.to === result.replacementEdge.from && e.weight === result.replacementEdge.weight);
                                      
                return {
                    from: e.from,
                    to: e.to,
                    label: e.weight.toString(),
                    weight: e.weight,
                    color: { color: isReplacement ? '#27AE60' : '#3498DB', highlight: isReplacement ? '#27AE60' : '#2980B9' },
                    width: isReplacement ? 3 : 2,
                    font: { multi: 'html', size: 14 }
                };
            });
            drawNetwork(nodesList, finalEdgesData, message);

        } else {
            edgesToDraw = result;
            message = `<h2>✅ Standard MST Computed. Total Weight: ${result.reduce((sum, e) => sum + e.weight, 0)}</h2>`;
            
            const finalEdgesData = edgesToDraw.map(e => ({
                from: e.from,
                to: e.to,
                label: e.weight.toString(),
                weight: e.weight,
                color: { color: '#3498DB' },
                width: 2,
                font: { multi: 'html', size: 14 }
            }));
             drawNetwork(nodesList, finalEdgesData, message);
        }

    } catch (error) {
        alert("Error: Failed to process request. Details: " + error.message);
        console.error(error);
    }
};

window.onload = () => {
    alert("Click on an edge in the graph to select it for removal"); 

    messageArea.innerHTML = "<p>Use the **'Copy Example'** button or enter your JSON to start.</p>";
};