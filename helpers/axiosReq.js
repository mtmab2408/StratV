import axios from 'axios';
import siteUrl from './siteUrl';

// Set up default Axios config
axios.defaults.withCredentials = true; // Required for sending cookies with requests

// Example function to get CSRF cookie from Laravel Sanctum
const getCsrfCookie = async () => {
  try {
    // Request the CSRF token
    const token = await axios.get(`${siteUrl}/sanctum/csrf-cookie`);
    console.log('CSRF cookie set');
  } catch (error) {
    console.error('Error fetching CSRF cookie:', error);
  }
};

// Example function to make an authenticated POST request
const postData = async (url, data) => {
  try {
    // Call this first to ensure CSRF token is set
    await getCsrfCookie();
    // return 'here';
    // Make the POST request with the CSRF token included automatically
    const response = await axios.post(url, data,{
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    });
    
    console.log('Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error posting data:', error);
  }
};

export default postData;
