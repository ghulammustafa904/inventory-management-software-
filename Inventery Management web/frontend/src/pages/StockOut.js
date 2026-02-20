import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getStockOuts, createStockOut, getProducts, exportStockOuts } from '../services/api';
import ExportButtons from '../components/ExportButtons';
import toast from 'react-hot-toast';
import { FiPlus } from 'react-icons/fi';

const StockOut = () => {
  const [stockOuts, setStockOuts] = useState([]);
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    product: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    invoiceNumber: '',
    quantity: '',
    sellingPrice: '',
    notes: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [stockRes, prodRes] = await Promise.all([
        getStockOuts({}),
        getProducts({})
      ]);
      setStockOuts(stockRes.data.data);
      setProducts(prodRes.data.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createStockOut(formData);
      toast.success('Stock out recorded successfully');
      setShowModal(false);
      fetchData();
      setFormData({ product: '', customerName: '', customerPhone: '', customerEmail: '', invoiceNumber: '', quantity: '', sellingPrice: '', notes: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to record stock out');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Stock Out</h1>
        <div className="flex gap-2">
          <ExportButtons data={stockOuts} filename="stock-out" apiExport={exportStockOuts} />
          <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
            <FiPlus /> Add Stock Out
          </button>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 text-left">Invoice #</th>
              <th className="px-4 py-3 text-left">Product</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Quantity</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Profit</th>
              <th className="px-4 py-3 text-left">Date</th>
            </tr>
          </thead>
          <tbody>
            {stockOuts.map((stock) => (
              <tr key={stock._id} className="border-b dark:border-gray-700">
                <td className="px-4 py-3">{stock.invoiceNumber}</td>
                <td className="px-4 py-3">{stock.product?.name}</td>
                <td className="px-4 py-3">{stock.customerName}</td>
                <td className="px-4 py-3">{stock.quantity}</td>
                <td className="px-4 py-3">${stock.sellingPrice}</td>
                <td className="px-4 py-3 font-bold">${stock.totalAmount}</td>
                <td className="px-4 py-3 text-green-600 font-bold">${stock.profit}</td>
                <td className="px-4 py-3">{new Date(stock.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-dark rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
          >
            <h3 className="text-2xl font-bold mb-4">Record Stock Out</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select
                className="input-field"
                value={formData.product}
                onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                required
              >
                <option value="">Select Product</option>
                {products.map((p) => (
                  <option key={p._id} value={p._id}>{p.name} (Stock: {p.quantity})</option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Customer Name"
                className="input-field"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                required
              />

              <input
                type="tel"
                placeholder="Customer Phone"
                className="input-field"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
              />

              <input
                type="email"
                placeholder="Customer Email"
                className="input-field"
                value={formData.customerEmail}
                onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
              />

              <input
                type="text"
                placeholder="Invoice Number"
                className="input-field"
                value={formData.invoiceNumber}
                onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                required
              />

              <input
                type="number"
                placeholder="Quantity"
                className="input-field"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />

              <input
                type="number"
                placeholder="Selling Price"
                className="input-field"
                value={formData.sellingPrice}
                onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                required
              />

              <textarea
                placeholder="Notes (optional)"
                className="input-field"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />

              <div className="flex gap-2">
                <button type="submit" className="btn-primary flex-1">Submit</button>
                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 bg-gray-300 rounded-lg">
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default StockOut;
