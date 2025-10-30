import { useEffect } from "react";
import { useState } from "react";
import axios from 'axios';

const Profile = () => {
     const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("https://summarizer-backend-93cg.onrender.com/profile", {
          withCredentials: true,
        });
        setUser(res.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500 text-lg font-medium">User not logged in</p>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg text-center">
        {/* Profile Image */}
        <div className="flex justify-center mb-6">
          <img
            src={user?.image?.url}
            alt="Profile"
            className="w-28 h-28 rounded-full border-4 border-blue-400 object-cover shadow-md"
          />
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold text-blue-700 mb-2">{user.name}</h2>

         
        {/* User Details */}
        <div className="space-y-3 mt-4 text-gray-700 text-center">
          <p>
            <span className="font-semibold text-gray-600">Email:</span> {user.email}
          </p> 
        </div> 
         
      </div>
    </div>
    </>
  );
}

export default Profile
