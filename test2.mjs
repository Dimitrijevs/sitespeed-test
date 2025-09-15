/**
 * @param {import('browsertime').BrowsertimeContext} context
 * @param {import('browsertime').BrowsertimeCommands} commands
 */

const BASE_URL = "https://www.amazon.de";

const BASE_TO_RENDER_WAIT_TIME = 10000;

const WAIT_TIME = 1000;

const CATEGORIES = [
    {
      name: "video_games",
      url: "/-/en/gp/browse.html?node=300992&ref_=nav_em__cvg_0_2_13_10",
      textToCheck: "Video Games",
    },
    {
      name: "german_books",
      url: "/-/en/gp/browse.html?node=186606&ref_=nav_em__bo_0_2_12_2",
      textToCheck: "German Books",
    },
    {
      name: "furniture",
      url: "/-/en/gp/browse.html?node=3517801&ref_=nav_em__home_decor_0_2_15_2",
      textToCheck: "Furniture",
    },
  ];

export default async function (context, commands) {

  commands.meta.setTitle("Test Amazon Webapp");

  commands.meta.setDescription("Test Amazon Webapp Description");


  await commands.measure.start("amazon-homepage");

  await commands.navigate(BASE_URL);

  await commands.measure.stop();
  

  for (const category of CATEGORIES) {
    await commands.measure.start(`amazon_${category.name}`);

    await commands.navigate(BASE_URL + category.url);

    await commands.wait.byTime(WAIT_TIME);

    // Check if the expected text exists on the page
    try {

      await commands.wait.bySelector(
        ".a-column.a-span12.aok-float-right.apb-browse-col-pad-left.apb-browse-two-col-center-margin-right",
        BASE_TO_RENDER_WAIT_TIME
      );

    } catch (e) {

      await commands.screenshot.take(`amazon_${category.name}`);

      return commands.measure.stopAsError("Error appeared:" + e);
    }

    await commands.wait.byTime(WAIT_TIME);

    await commands.measure.stop();
  }
}
