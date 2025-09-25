import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_APIKEY,
})

export default api
