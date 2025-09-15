/**
 * @param {import('browsertime').BrowsertimeContext} context
 * @param {import('browsertime').BrowsertimeCommands} commands
 */

const BASE_URL = "https://www.amazon.de/?language=en_GB&currency=EUR";

const BASE_TO_RENDER_WAIT_TIME = 10000;

const WAIT_TIME = 1000;

export default async function (context, commands) {

  commands.meta.setTitle("Test Amazon Webapp");

  commands.meta.setDescription("Test Amazon Webapp Description");

  await commands.measure.start("amazon-homepage");

  await commands.navigate(BASE_URL);

  await commands.scroll.toBottom();

  await commands.wait.byTime(WAIT_TIME);

  try {

    await commands.wait.bySelector(
      ".navFooterLine.navFooterLinkLine.navFooterPadItemLine.navFooterCopyright",
      BASE_TO_RENDER_WAIT_TIME
    );

  } catch (e) {

    await commands.screenshot.take("amazon_footer");

    return commands.measure.stopAsError("Amazon error:" + e);
  }

  await commands.measure.stop();
}
