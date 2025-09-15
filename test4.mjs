/**
 * @param {import('browsertime').BrowsertimeContext} context
 * @param {import('browsertime').BrowsertimeCommands} commands
 */

const BASE_URL = "https://www.amazon.de/?language=en_GB&currency=EUR";

export default async function (context, commands) {

  await commands.measure.start("amazon-homepage");

  await commands.navigate(BASE_URL);

  await commands.measure.stop();

  const domCounters = await commands.cdp.sendAndGet("Memory.getDOMCounters");
  const heapStats = await commands.cdp.sendAndGet("Runtime.getHeapUsage");
  const perfMetrics = await commands.cdp.sendAndGet("Performance.getMetrics");

  context.log.info("Memory.getDOMCounters %j", domCounters);
  context.log.info("Runtime.getHeapUsage %j", heapStats);
  context.log.info("Performance.getMetrics %j", perfMetrics);

  await commands.measure.addObject("custom.metrics", {
    domCounters,
    heapStats,
    perfMetrics,
  });
}