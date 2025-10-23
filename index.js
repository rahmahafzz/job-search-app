import connectDB from "./DB/connection.js";
import dotenv from "dotenv";
import express from "express";
import authRouter from "./src/modules/auth/auth.router.js"
import userRouter from "./src/modules/user/user.router.js"
import companyRouter from "./src/modules/company/company.router.js"
import jobRouter from "./src/modules/job/job.router.js"
import appRouter from "./src/modules/application/application.router.js"
dotenv.config();
const app = express();

//parsing
app.use(express.json());
await connectDB();
//routers 
// auth router
app.use("/auth",authRouter);
// user router
app.use("/user",userRouter);
// company router
app.use("/company",companyRouter);
// company router
app.use("/job",jobRouter);
// company router
app.use("/application",appRouter);


//page not found handler
app.all("*",(req,res,next)=>{
    return next(new Error("page not found",{cause:404}));
})
//global error handler
app.use((error,req,res,next)=>{
    const statusCode = error.status || 500;
    return res.status(statusCode).json({
      success: false,
      message: error.message,
      stack: error.stack,
    });
});
// app.listen(process.env.PORT, () =>
//   console.log("server running at", process.env.PORT)
// );
const PORT = process.env.PORT || 3000;


app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
  .on('error', err => {
    if (err.code === 'EADDRINUSE') {
      console.error(` Port ${PORT} is already in use. Try another port.`);
      process.exit(1);
    } else {
      throw err;
    }
  });

