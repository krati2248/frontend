import React from 'react';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

const Home = () => {
  const location = useLocation();
  const [text, setText] = useState("");
  const [error, setError] = useState('');
  const [summary, setSummary] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

    useEffect(() => {
      const fetchData = async () => {
  
        await axios.get('https://summarizer-backend-93cg.onrender.com/me', { withCredentials: true })
          .then((resp) => setUser(resp.data))
          .catch(() => setUser(null));
  
      };
      fetchData();
    }, []);
  useEffect(() => {
    if (location.state?.message) {
      toast.success(location.state.message);
      window.history.replaceState({}, document.title);
    }
  }, []);
  const handleChange = (e) => {
    setText(e.target.value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    data.append("content", text);
    try {
      const resp = await axios.post('https://summarizer-backend-93cg.onrender.com/createsummary', data, { withCredentials: true });
      console.log(resp.data);
      if (resp.data && resp.data.summaryText) {
        setSummary(resp.data.summaryText);
      }
    }
    catch (err) {
      const message = err?.response?.data?.message || 'login failed';
      setError(message);

    }
    finally
    {
       setLoading(false);
    }
  }
  return (
    <>
      <div className="min-h-screen bg-blue-100">
      {user && (<p className="text-center p-8 text-3xl font-bold text-black-400">Hi, {user.name}</p>)}
      <div className="min-h-screen bg-blue-100 flex items-center justify-center">
         
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 p-10 border border-gray-200">
           
          {/* Left Block — Input */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold text-indigo-700 mb-6 text-center md:text-left">Enter Text
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col space-y-5 flex-grow">
              <textarea
                value={text}
                onChange={handleChange}
                placeholder="Paste or type your content here..."
                rows="10"
                className="border border-indigo-200 rounded-xl px-5 py-3 bg-white shadow-sm 
                     focus:outline-none focus:ring-4 focus:ring-indigo-300 
                     transition duration-200 placeholder-gray-400 resize-none"
                required
              />

               <div className="flex justify-center">
      <button
        type="submit"
        onClick={handleSubmit}
        disabled={loading}
        className="w-full md:w-auto bg-gradient-to-r from-indigo-500 to-blue-600 
                   text-white text-lg font-semibold py-3 px-8 rounded-xl 
                   hover:from-indigo-600 hover:to-blue-700 shadow-md 
                   transition duration-300"
      >
        {loading ? "Generating..." : "Summary"}
      </button>
    </div>
            </form>
          </div>

          {/* Right Block — Output */}
          <div className="border border-indigo-200 rounded-2xl p-6 shadow-inner flex flex-col">
            <h3 className="text-2xl font-semibold text-indigo-700 mb-4 text-center md:text-left">
              Summary
            </h3>
            {summary && (
              <div className="overflow-y-auto max-h-[400px] p-2">
                <p className="text-gray-800 leading-relaxed whitespace-pre-line">
                  {summary}
                </p>
              </div>
            )}
          </div>

        </div>
        </div>
        </div>
    </>
  )
}

export default Home
