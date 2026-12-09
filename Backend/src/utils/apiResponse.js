class apiResponse{
    constructor(StatusCode , data , message = "message"){
        this.StatusCode = StatusCode,
        this.data = data, 
        this.message = message, 
        this.success = StatusCode<400
    }
}

export default apiResponse;