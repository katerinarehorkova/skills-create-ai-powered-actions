const { rateJoke } = require("./rateJoke");
const core = require("@actions/core");

async function run() {
  // Get inputs
  const joke = core.getInput("joke", { required: true });
  const token = core.getInput("token", { required: true });

  // Rate the joke using GitHub Models
  const rating = await rateJoke(joke, token);

  // Set the output as JSON for workflow fromJSON()
  core.setOutput("result", JSON.stringify(rating));
}

module.exports = { run };
