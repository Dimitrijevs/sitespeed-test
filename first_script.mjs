/**
 * @param {import('browsertime').BrowsertimeContext} context
 * @param {import('browsertime').BrowsertimeCommands} commands
 */

const WEB_SITE = "https://quickpizza.grafana.com/";

export default async function (context, commands) {
  commands.meta.setTitle("Test Grafana Quick Pizza App");

  commands.meta.setDescription(
    "Test the first page, click the 'Pizza, Please!' button and then choose 'Our recommendation' to check the result and meassure the page"
  );

  await commands.measure.start(WEB_SITE, "pageTimingMetricsDefault");

  await commands.click.byName("pizza-please");
  await commands.wait.byTime(1000);

  // stop execution
  await commands.measure.stop();
}
