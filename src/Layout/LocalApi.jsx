import axios from 'axios';

const Baseurl = 'https://summarizer-backend-93cg.onrender.com';
const axiosInstance = axios.create({
  baseURL: Baseurl,
  withCredentials: true
});

export const Register = (data) => {
  return axiosInstance.post('/register', data);
};

export const Login = (data) => {
  return axiosInstance.post('/login', data, { withCredentials: true });
}

export const CreateArticle = (data) => {
  return axiosInstance.post('/createarticle', data, { withCredentials: true });
}

export const getAll = () => {
  return axiosInstance.get('/getAll',{ withCredentials: true });
};

export const getSummary = (id) => {
  return axiosInstance.get(`/getSummary/${id}`,{ withCredentials: true });
};