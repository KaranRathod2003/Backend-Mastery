// FUNCTION validateRegister(req, res, next):
    
//     1. Extract email, password, name from req.body
    


const validateRegister = (req, res, next)=>{
    const {email, password, name} = req.body;

    if(!email || !password || !name){
        return res.status(400).json({
            success : false,
            message : "All fields required"
        })
        
    }
    if(!email.includes("@")){
        return res.status(400).json({
            success : false,
            message : "Invalid email format"
        })
        
    }
    if(password.length < 6){
         return res.status(400).json({
            success : false,
            message : "Password must be at least 6 characters"
        })
        next();
    }

   
}


//     2. Check if ALL fields exist:
//        IF any field is missing OR empty:
//            - Send 400 status
//            - Send error message "All fields required"
//            - Return (stop execution)
    
//     3. Validate email format:
//        IF email doesn't contain "@":
//            - Send 400 status
//            - Send error message "Invalid email format"
//            - Return
    
//     4. Validate password length:
//        IF password length < 6:
//            - Send 400 status
//            - Send error message "Password must be at least 6 characters"
//            - Return
    
//     5. If all validations pass:
//        - Call next() to continue
// // END FUNCTION