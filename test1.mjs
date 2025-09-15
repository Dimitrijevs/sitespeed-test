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

  try {

    await commands.measure.start("amazon-homepage");

    await commands.navigate(BASE_URL);

    await commands.wait.bySelector("#nav-search-bar-form", BASE_TO_RENDER_WAIT_TIME);

    await commands.measure.stop();

  } catch (e) {

    await commands.screenshot.take('amazon-homepage-failure');

    return commands.measure.stopAsError('Error appeared:' + e);
  }

  try {

      await commands.measure.start("amazon-search");
    
      await commands.click.bySelector("#twotabsearchtextbox");
    
      await commands.addText.bySelector("Iphone 16", "#twotabsearchtextbox");
    
      await commands.wait.byTime(WAIT_TIME);
    
      await commands.click.bySelector("#nav-search-submit-button");
    
      await commands.wait.bySelector('.a-section.a-spacing-none.s-messaging-widget-results-header', BASE_TO_RENDER_WAIT_TIME);

      await commands.measure.stop();

  } catch (e) {

    await commands.screenshot.take('amazon-search-failure');

    return commands.measure.stopAsError('Error appeared:' + e);
  }
}
