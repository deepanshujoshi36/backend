require("dotenv").config();
const express = require("express");
//or import express from "express"; // if you are using ES6 modules
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/twitter", (req, res) => {
  res.send("hello twitter");
});

app.get("/login", (req, res) => {
  res.send("<h1>hi from sachin joshi</h1>");
});
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
