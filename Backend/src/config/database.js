import mongoose from "mongoose"
const connectToDb=()=>{
    mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("conncet to database")
})
}
export default connectToDb


