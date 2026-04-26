import React from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCw, RotateCcw, Save, Share, Download, Undo, Redo } from 'lucide-react';
import useSculptureStore from '../store/sculptureStore';

interface SculptureControlsProps {
  onSave: () => void;
  onShare: () => void;
  onDownload: () => void;
}

const SculptureControls: React.FC<SculptureControlsProps> = ({
  onSave,
  onShare,
  onDownload,
}) => {
  const { undo, redo, canUndo, canRedo } = useSculptureStore();

  return (
    <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
      <div className="bg-white rounded-lg shadow-md p-2 space-y-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={() => {}}
        >
          <ZoomIn className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={() => {}}
        >
          <ZoomOut className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={() => {}}
        >
          <RotateCw className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={() => {}}
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-2 space-y-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`p-2 rounded-lg ${
            canUndo() ? 'hover:bg-gray-100' : 'opacity-50 cursor-not-allowed'
          }`}
          onClick={undo}
          disabled={!canUndo()}
        >
          <Undo className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`p-2 rounded-lg ${
            canRedo() ? 'hover:bg-gray-100' : 'opacity-50 cursor-not-allowed'
          }`}
          onClick={redo}
          disabled={!canRedo()}
        >
          <Redo className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-2 space-y-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={onSave}
        >
          <Save className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={onShare}
        >
          <Share className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="p-2 hover:bg-gray-100 rounded-lg"
          onClick={onDownload}
        >
          <Download className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
};

export default SculptureControls;