import React from 'react';
import { FiDownload } from 'react-icons/fi';
import { exportToCSV, exportToExcel } from '../utils/export';
import toast from 'react-hot-toast';

const ExportButtons = ({ data, filename, apiExport }) => {
  const handleCSVExport = async () => {
    try {
      if (apiExport) {
        const response = await apiExport();
        const blob = new Blob([response.data], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${filename}-${Date.now()}.csv`;
        a.click();
      } else {
        exportToCSV(data, filename);
      }
      toast.success('CSV exported successfully!');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const handleExcelExport = () => {
    try {
      exportToExcel(data, filename);
      toast.success('Excel exported successfully!');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={handleCSVExport}
        className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all"
      >
        <FiDownload /> Export CSV
      </button>
      <button
        onClick={handleExcelExport}
        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
      >
        <FiDownload /> Export Excel
      </button>
    </div>
  );
};

export default ExportButtons;
