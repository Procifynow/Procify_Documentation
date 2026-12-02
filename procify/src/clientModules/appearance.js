import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Re-apply the saved high-contrast choice as early as possible (avoids a flash on page load).
if (ExecutionEnvironment.canUseDOM) {
  try {
    const v = localStorage.getItem('procify-appearance');
    if (v === 'hcb') document.documentElement.setAttribute('data-hc', 'black');
    else if (v === 'hcw') document.documentElement.setAttribute('data-hc', 'white');
  } catch (e) {}
}
