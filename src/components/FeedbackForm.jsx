import { useState } from "react"
import { TextField, Button, Box, Typography } from "@mui/material"

function FeedbackForm(){

const [name,setName] = useState("")
const [email,setEmail] = useState("")
const [feedback,setFeedback] = useState("")

const submitHandler = (e) => {

e.preventDefault()

if(!email.includes("@")){
alert("Email must contain @")
return
}

if(feedback.length > 15){
alert("Feedback max 15 characters")
return
}

alert("Feedback submitted")

}

return(

<Box>

<Typography variant="h5">Student Feedback Form</Typography>

<form onSubmit={submitHandler}>

<TextField
label="Student Name"
value={name}
onChange={(e)=>setName(e.target.value)}
fullWidth
margin="normal"
/>

<TextField
label="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
fullWidth
margin="normal"
/>

<TextField
label="Feedback"
value={feedback}
onChange={(e)=>setFeedback(e.target.value)}
fullWidth
margin="normal"
inputProps={{maxLength:15}}
/>

<Button
variant="contained"
type="submit"
>
Submit
</Button>

</form>

</Box>

)

}

export default FeedbackForm