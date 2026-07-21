const express = require("express");
const app = express();
const cors = require("cors");
const port = 3100;
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Require the cloudinary library
const cloudinary = require("cloudinary").v2;

// Return "https" URLs by setting secure: true
const cloudinary_confg = cloudinary.config({
  cloud_name: "your_cloude_name",
  api_key: "your_api_key",
  api_secret: "your_api_secret",
  private_cdn: false,
  secure_distribution: null,
  secure: true,
});

// Log the configuration
console.log(cloudinary_confg);

app.get("/", (req, res) => {
  res.send("I am working fine");
});

app.post("/upload", async (req, res) => {
  try {
    // Upload the image
    console.log(req.body);
    const result = await cloudinary.uploader.upload(req.body.file);
    console.log(result);
    res.send(result.public_id);
  } catch (error) {
    console.error(error);
  }
});

app.listen(port, () => {
  console.log("app is running on port that it is running on");
});
