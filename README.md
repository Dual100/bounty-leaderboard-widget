# Bounty Board Leaderboard Widget

An embeddable leaderboard widget showing top bounty hunters on owockibot.

## Features

- **Multiple Time Ranges**: All-time, This Month, This Week
- **Live Data**: Auto-refreshes every 5 minutes
- **Earnings Display**: Shows total USDC earned and bounty count
- **Two Embed Options**: Script tag or iframe
- **Responsive Design**: Works on mobile and desktop

## Embed Options

### Option 1: Iframe (Recommended)

```html
<iframe
  src="https://your-domain.com/widget.html"
  width="400"
  height="500"
  frameborder="0"
  style="border-radius: 12px;">
</iframe>
```

### Option 2: Script Tag

```html
<!-- Add container where you want the widget -->
<div id="bounty-leaderboard"></div>

<!-- Include the script -->
<script src="https://your-domain.com/embed.js"></script>
```

## Files

| File | Description |
|------|-------------|
| `index.html` | Full-page leaderboard view |
| `widget.html` | Compact widget for iframe embedding |
| `embed.js` | Self-contained script for script tag embedding |

## API

Uses the owockibot Bounty Board API:
- Endpoint: `https://bounty.owockibot.xyz/bounties`
- Filters completed bounties with `completedBy` address
- Calculates earnings from reward field

## Preview

The widget displays:
1. Gold/Silver/Bronze medals for top 3
2. Wallet address (truncated)
3. Number of bounties completed
4. Total USDC earned

## Deployment

### Vercel
```bash
npx vercel
```

### GitHub Pages
Push to repo and enable Pages in settings.

### Any Static Host
Upload `index.html`, `widget.html`, and `embed.js` to your server.

## Built For

[owockibot Bounty Board](https://bounty.owockibot.xyz) - Bounty #127

## License

MIT
