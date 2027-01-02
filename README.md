# Writepad — Free Online Notepad

A browser-based writing pad for everyday text that lets you write, format, and manage `.html` documents directly from a local folder on your device.

The goal of this project is to provide a lightweight writing experience where your files stay on your machine instead of being uploaded to any server. It uses the browser's File System Access API to securely connect with a user-selected folder and perform file operations directly from the web application.

## Features

* Edit HTML files directly from your local folder
* Create new files
* Rename files
* Delete files
* Open previously used folders after refresh
* Local-first workflow with files saved to your chosen folder
* Data remains stored on your device

## How to Use

### 1. Select a Folder

* Open the application.
* Click the **Select Folder** button.
* Choose the folder where you want to store your files.
* Allow permission when the browser asks.

The selected folder will be remembered for future sessions.

### 2. Open a File

* The editor will display available HTML files from the selected folder.
* Click on any file to open it in the editor.
* Make your changes.

### 3. Create a New File

* Click **+ New File**.
* Enter the file name.
* Press Enter or click the create button.
* The new HTML file will be created inside the selected folder.

### 4. Rename a File

* Hover over a file in the sidebar.
* Click the rename icon.
* Enter the new name.
* Press Enter to save the change.

### 5. Delete a File

* Hover over a file.
* Click the delete icon.
* Confirm deletion.

### 6. Switch or Disconnect Folder

* Use **Switch** to select another folder.
* Use **✕** to disconnect the current folder from the application.

## Storage & Privacy

* Your files are never uploaded to a server.
* All file operations happen directly between your browser and your selected folder.
* Folder access is controlled by browser permissions.
* Application settings are stored locally using IndexedDB.

## Requirements

A browser supporting the File System Access API is required.

Recommended browsers:

* Google Chrome
* Microsoft Edge
