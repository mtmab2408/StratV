const errorDetails = (error) =>{
    if (error.response) {
      // Server responded with a status other than 2xx
      console.error('Error posting data:', error.response.data); // Response body from the server
      console.error('Status Code:', error.response.status);       // HTTP status code
      console.error('Headers:', error.response.headers);          // Response headers
    } else if (error.request) {
      // The request was made but no response was received
      console.error('No response received:', error.request);     // The request details
    } else {
      // Something happened in setting up the request
      console.error('Error:', error.message);
    }
    
    // Log any additional error information
    console.error('Error details:', error);
  }

export default errorDetails;