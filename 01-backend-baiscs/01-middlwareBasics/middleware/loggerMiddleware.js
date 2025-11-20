// FUNCTION loggerMiddleware(req, res, next):
    
//     1. Get current timestamp
//     2. Get HTTP method (GET, POST, etc.)
//     3. Get request URL/path
//     4. Print to console: "[timestamp] METHOD /path"
//     5. Call next() to continue
    
// END FUNCTION

const loggerMiddleware = (req, res, next) =>{
    const timeStamp = new Date().toISOString();
    const method = req.method
    const path = req.url;
    console.log(`[${timeStamp}] ${method} ${path}`)
}

export { loggerMiddleware }