export default async function run(page) {
  const summaries = page.locator('#experiencia button[aria-controls]');
  const count = await summaries.count();
  const first = summaries.first();
  await first.click();
  await page.waitForFunction(() => {
    const details = document.querySelector('#experiencia-0-detalhes');
    return details && details.getClientRects().length > 0;
  });
  const details = page.locator('[role="region"][aria-labelledby="experiencia-0-titulo"]');
  return {
    accordionCount: count,
    firstExpanded: await first.getAttribute('aria-expanded'),
    detailsVisible: await details.isVisible(),
    detailsContainTasks: (await details.innerText()).includes('Principais Atividades'),
  };
}
