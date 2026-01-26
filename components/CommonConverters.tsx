export function formatDate(isoString: string) {
    const date = new Date(isoString);
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
  
    const time = date.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });
  
    if (date.toDateString() === now.toDateString()) return `Today, ${time}`;
    if (date.toDateString() === yesterday.toDateString()) return `Yesterday, ${time}`;
    return `${date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })}, ${time}`;
}