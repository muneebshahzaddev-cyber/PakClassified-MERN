import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import ConnectDB from "./common/util.db.js";

// dirname fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
const app = express();

// Middlewares
app.use(cookieParser());
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Root route
app.get("/", (req, res) => {
  res.send("your server is ready ok");
});

// Routes (import instead of require)
import roleRoutes from "./Routes/Role.routes.js";
import userRoutes from "./Routes/User.routes.js";
import countryRoutes from "./Routes/country.routes.js";
import provinceRoutes from "./Routes/Province.routes.js";
import cityRoutes from "./Routes/cites.routes.js";
import cityAreaRoutes from "./Routes/cityArea.routes.js";
import statusRoutes from "./Routes/advertisment_status.routes.js";
import typeRoutes from "./Routes/advertisment_type.routes.js";
import categoryRoutes from "./Routes/advertisment_category.routes.js";
import subCategoryRoutes from "./Routes/Sub_category.routes.js";
import advertismentRoutes from "./Routes/advertisment.routes.js";
import contactRoutes from "./Routes/Contact.routes.js";

app.use("/api/role", roleRoutes);
app.use("/api/user", userRoutes);
app.use("/api/country", countryRoutes);
app.use("/api/province", provinceRoutes);
app.use("/api/city", cityRoutes);
app.use("/api/city_area", cityAreaRoutes);
app.use("/api/status", statusRoutes);
app.use("/api/types", typeRoutes);
app.use("/api/catagory", categoryRoutes);
app.use("/api/subCatagory", subCategoryRoutes);
app.use("/api/advertisment", advertismentRoutes);
app.use("/api/contactPage", contactRoutes);

// DB Connection
ConnectDB()
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(() => console.log("❌ Database connection failed"));

// Server Start
const port = process.env.PORT || 5000;
const host = process.env.HOST || "localhost";

app.listen(port, host, () => {
  console.log(`🚀 Server running at http://${host}:${port}`);
});
