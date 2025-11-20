/* 
FUNCTION corsMiddleware(req, res, next):
    
    1. Set response header "Access-Control-Allow-Origin" to "*"
    2. Set response header "Access-Control-Allow-Methods" to "GET, POST, PUT, DELETE"
    3. Set response header "Access-Control-Allow-Headers" to "Content-Type, Authorization"
    
    4. IF request method is OPTIONS (preflight):
       - Send 200 status
       - Return (stop)
    
    5. Call next() to continue
    
END FUNCTION

*/

import { asyncHandler } from "../utils/ascynhandler";

const corsMiddleware = asyncHandler(async (req, res, next)=>{
  const headers = {
    "Access-Control-Allow-Origin" : "*",
    "Access-Control-Allow-Methods"  : "GET, POST, PUT, DELETE",
    "Access-Control-Allow-Headers" : "Content-Type, Authorization"
  }  
  const method = req.method;
  if(method === "OPTIONS"){
    return res.status(200)
  }
  next();
})