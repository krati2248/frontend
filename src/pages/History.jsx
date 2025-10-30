import axios from 'axios';
import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

const History = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const resp = await axios.get('https://summarizer-backend-93cg.onrender.com/getAll', { withCredentials: true });
        setSummary(resp.data);
      }
      catch (error) {
        console.error("Error fetching history:", error);
      }
      finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://summarizer-backend-93cg.onrender.com/delete/${id}`, { withCredentials: true });
      setSummary(prev => prev.filter(item=>item.id !== id));
    }
    catch (error) {
      console.log(error);
    }
  }
  if (loading) return <p className="p-4 text-gray-600">Loading your history...</p>;
  return (
    <>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">History</h1>
        {summary.length === 0 ? (
          <p className="text-gray-500">No summaries yet.</p>
        ) : (
          <ul className="space-y-4">
            {summary.map((item) => (
              <li
                key={item._id}
                className="p-4 border rounded-xl shadow hover:shadow-lg transition-all"
              >
                <Link
                  to={`/getSummary/${item._id}`}
                  className="text-blue-600 font-semibold hover:underline"
                >
                  {item.article?.content.slice(0, 60)}...
                </Link>
                <p className="text-sm text-gray-500 mt-1">
                  {item.summaryText.slice(0, 80)}...
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(item.createdAt).toLocaleString()}
                </p>
                <button
                  onClick={() => handleDelete(item._id)}

                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default History
