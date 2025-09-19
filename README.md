# BiteSpeed Frontend Task: Chatbot Flow Builder

A React-based visual flow builder for creating chatbot conversation flows with drag-and-drop functionality.

## 🌟 Overview

This project implements a chatbot flow builder that allows users to create conversational flows by connecting multiple message nodes together. Built with Next.js and React Flow, it provides an intuitive visual interface for designing chatbot conversation logic.

## ✨ Features

### 🔗 Flow Building
- **Visual Node Connection**: Connect nodes with edges to define conversation flow
- **Drag & Drop Interface**: Easy-to-use interface for building flows
- **Real-time Validation**: Instant feedback on flow structure

### 📝 Text Nodes
- **Multiple Text Messages**: Support for multiple text nodes in a single flow
- **Editable Content**: Modify text content through the settings panel
- **Extensible Design**: Architecture ready for additional node types

### 🎛️ Nodes Panel
- **Node Library**: Central repository of available node types
- **Drag & Drop**: Add nodes to the canvas by dragging from the panel
- **Extensible Architecture**: Designed to easily accommodate new node types

### 🔌 Connection System
- **Source Handles**: Each node can have outgoing connections
  - ⚠️ **Limitation**: Only one edge per source handle
- **Target Handles**: Each node can receive incoming connections
  - ✅ **Flexibility**: Multiple edges can connect to one target handle

### ⚙️ Settings Panel
- **Dynamic Interface**: Replaces nodes panel when a node is selected
- **Text Editing**: Dedicated text field for editing selected node content
- **Context-Sensitive**: Shows relevant options based on selected node type

### 💾 Save Functionality
- **Flow Validation**: Comprehensive validation before saving
- **Error Detection**: Identifies invalid flow configurations
- **Save Condition**: Shows error if multiple nodes exist with empty target handles

## 🛠️ Technology Stack

- **Next.js**: Frontend framework
- **React Flow**: Flow builder library
- **TypeScript**: Programming language
- **Tailwind CSS**: Styling and layout

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chatbot-flow-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## ✅ Usage

1. **Drag a Text Node** from the Nodes Panel to the canvas.
2. **Connect nodes** using edges via source and target handles.
3. **Click a node** to edit its text in the Settings Panel.
4. **Press Save** to validate and save the chatbot flow.

## 🧩 Future Improvements

- Support for additional node types (e.g., Image Node, Button Node)
- Export/Import flow as JSON
- Better validation rules for chatbot flows
- Undo/Redo functionality

---

Built with ❤️ for BiteSpeed Frontend Task