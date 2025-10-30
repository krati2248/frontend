import React from 'react'
import { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom'
import axios from 'axios';
const Summary = () => {
    const { id } = useParams();
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchSummary = async () => {
            try {
                const resp = await axios.get(`https://summarizer-backend-93cg.onrender.com/getSummary/${id}`,{ withCredentials: true });
                setSummary(resp.data);
            }
            catch (error) {
                console.error("Error fetching history:", error);
            }
            finally
            {
                setLoading(false);
            }
        };
        fetchSummary();
    }, []);
    if (loading) return <p className="p-4 text-gray-600">Loading summary...</p>;
  return (
    <>
      <div className="p-6">
      <h2 className="text-2xl font-bold mb-3">Article</h2>
      <p className="mb-6 text-gray-700 whitespace-pre-line border p-3 rounded-lg">
        {summary.article?.content}
      </p>

      <h2 className="text-xl font-semibold mb-2">Generated Summary</h2>
      <p className="text-gray-800 border p-3 rounded-lg bg-gray-50">
        {summary.summaryText}
      </p>
    </div>
    </>
  )
}

export default Summary;
