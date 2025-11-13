# MST Solver: Interactive Edge Replacement

This project offers an interactive web application that visualizes algorithms for calculating the Minimum Spanning Tree (MST) and demonstrates the concept of **Efficient Edge Replacement** for MST updates.

The solution is split into two distinct parts:  
- a **Java/Spring Boot backend** for graph processing  
- a **static frontend** for visualization.

---

## 🚀 Project Setup and Launch Flow

The application requires both the backend and frontend services to be running concurrently.

### 1. Backend Service (Java/Spring Boot)

The backend handles the core logic for MST calculation and optimized edge replacement. The most crucial step is running the main application class.

| IDE Used       | Launch Command / Method           | Access Endpoint                  |
| -------------- | -------------------------------- | ------------------------------- |
| IntelliJ IDEA  | Run the `MstWebApplication.java` main class | `http://127.0.0.1:8081/api/mst` |

---

### 2. Frontend Interface

The frontend provides the user interface for input and visualization.

| IDE Used | Launch Method                                   | File Requirements                     |
| -------- | ---------------------------------------------- | ----------------------------------- |
| VS Code  | Use the **Live Server** extension (recommended for correct API access) | `index.html`, `style.css`, `script.js` in the same directory |
<img width="1382" height="862" alt="image" src="https://github.com/user-attachments/assets/4800fba5-e1ce-4058-b84b-4b05eac38c34" />
<img width="1377" height="862" alt="image" src="https://github.com/user-attachments/assets/b90d4880-76ca-4b25-bb7b-affa6964d3ff" />

---

## 💡 Application Usage Guide

The application supports two primary modes accessible via the **"Compute MST / Replace Edge"** button.

### A. Computing the Standard MST

- **Input:**  
  Click the **"Copy Example to Input"** button to load a valid graph structure into the main JSON input field.

- **Run:**  
  Click the **"Compute MST / Replace Edge"** button.

- **Output:**  
  The graph visualization will display the initial MST, and the Message Area will confirm its total weight.

---

### B. Efficient Edge Replacement (Key Feature)

This feature demonstrates updating an existing MST with minimal re-computation.

- **Select Edge for Removal:**  
  Click any edge on the displayed MST.  
  The main JSON input will automatically update, adding the selected edge details under the `"edgeToRemove"` key.  
  A message confirms the selection.

- **Execute Replacement:**  
  Click the **"Compute MST / Replace Edge"** button again.

- **Result:**  
  The backend applies the optimized edge replacement logic.  
  The new MST is drawn: the replacement edge is highlighted **green** for easy identification.  
  The Message Area provides a detailed breakdown:  
  - Initial MST weight  
  - The removed edge  
  - The found replacement edge  
  - Final weight of the new MST

---

## Additional Notes

- Make sure the backend is running and accessible on the specified port before using the frontend.  
- The frontend requires the Live Server or a similar static server to avoid CORS issues when communicating with the backend.

---
