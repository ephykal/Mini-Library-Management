import app from "./app.js";
import { connectToDB } from "./src/config/db.js";
import { Logger } from "./src/config/logger.js";
import config from "./src/config/config.env.js";

const PORT = config.PORT || 3000;

app.get("/", (req, res) => {
  res.status(200).send("Welcome to the FavLib API");
});

app.listen(PORT, async () => {
  await connectToDB();
  Logger.info(`Server running on port: ${PORT}`);
});
