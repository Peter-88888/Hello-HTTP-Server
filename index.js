// 1. Require the dependency (the http module from Node)
const http = require('http');

// Define the port number
const PORT = 8080;

// 2. Create a server object
const server = http.createServer((req, res) => {
  // Log each request path to the console
  console.log(req.url);
  
  // Send headers with status code 200
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  
  // Send body response
  res.end('Hello World');
});

// 3. Add a listener to handle incoming connections
// 4. Start the server and log the port number
server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});