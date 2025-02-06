import React, { useState } from "react";
import { FaFolder, FaFolderOpen, FaFile, FaEdit, FaTrash } from "react-icons/fa";

const initialData = {
  Documents: ["Document1.jpg", "Document2.jpg", "Document3.jpg"],
  Desktop: ["Screenshot1.jpg", "videopal.mp4"],
  Downloads: {
    Drivers: ["Printerdriver.dmg", "cameradriver.dmg"],
    Applications: ["Webstorm.dmg", "Pycharm.dmg", "FileZilla.dmg", "Mattermost.dmg"],
    "chromedriver.dmg": null,
  },
};

const Folder = ({ name, children, depth, onRename, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(name);

  return (
    <div className="ml-4">
      <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition">
        <span onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
          {isOpen ? (
            <FaFolderOpen className="text-yellow-400" />
          ) : (
            <FaFolder className="text-yellow-400" />
          )}
        </span>
        {isEditing ? (
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={() => {
              onRename(name, newName);
              setIsEditing(false);
            }}
            className="border px-2 py-1 rounded focus:outline-none"
            autoFocus
          />
        ) : (
          <span className="cursor-pointer font-medium" onDoubleClick={() => setIsEditing(true)}>
            {name}
          </span>
        )}
        <FaEdit className="text-blue-500 cursor-pointer hover:text-blue-700 transition" onClick={() => setIsEditing(true)} />
        <FaTrash className="text-red-500 cursor-pointer hover:text-red-700 transition" onClick={() => onDelete(name)} />
      </div>
      {isOpen && <div className="ml-6">{children}</div>}
    </div>
  );
};

const File = ({ name }) => {
  return (
    <div className="ml-6 flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition">
      <FaFile className="text-gray-500" />
      <span>{name}</span>
    </div>
  );
};

const FolderStructure = ({ data, depth = 0 }) => {
  return (
    <div>
      {Object.entries(data).map(([key, value]) =>
        typeof value === "object" ? (
          <Folder key={key} name={key} depth={depth}>
            <FolderStructure data={value} depth={depth + 1} />
          </Folder>
        ) : (
          <File key={key} name={key} depth={depth} />
        )
      )}
    </div>
  );
};

const App = () => {
  return (
    <div className="p-5 max-w-lg mx-auto bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">Folder Structure</h1>
      <FolderStructure data={initialData} />
    </div>
  );
};

export default App;
