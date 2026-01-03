# qbitwebui

<div align="center"> 
 <img width="200" height="200" alt="logo" src="https://github.com/user-attachments/assets/431cf92d-d8e6-4be7-a5b6-642ed6ab9898" />

### A modern web interface for managing multiple qBittorrent instances

Built with [React](https://react.dev/), [Hono](https://hono.dev/), and [Bun](https://bun.sh/)

</div>

## Features

- **Multi-instance** - Manage multiple qBittorrent instances from one dashboard
- **Instance statistics** - Overview of all instances with status, speeds, torrent counts
- **Optional authentication** - Bypass webapp login for LAN-only deployments
- **Anonymous qBittorrent access** - Support for IP-whitelisted qBittorrent instances (no credentials needed)
- **User accounts** - Register/login with secure session management (when auth is enabled)
- **Prowlarr integration** - Search indexers and send torrents directly to qBittorrent
- **Real-time monitoring** - Auto-refresh torrent status, speeds, progress
- **Customizable columns** - Show/hide columns, drag and drop reorder
- **Torrent management** - Add via magnet/file, set priorities, manage trackers/peers
- **Organization** - Filter by status, category, tag, or tracker
- **Bulk actions** - Multi-select with context menu, keyboard navigation
- **Themes** - Multiple color themes included
- **Encrypted storage** - qBittorrent credentials stored with AES-256-GCM

## LAN-Only / Authentication Bypass

This fork includes optional authentication bypass for trusted LAN deployments:

### Webapp Authentication Bypass
The webapp automatically authenticates all users as "admin" without requiring login. This is useful for:
- Home networks where physical access = trusted access
- Docker deployments on private VLANs/macvlan networks
- Environments behind reverse proxy authentication

⚠️ **Security Note**: Only use this on trusted networks. Anyone who can reach the webapp URL will have full access.

### qBittorrent Authentication Bypass
When adding instances, you can uncheck "Require qBittorrent login" to skip authentication. This requires:
- qBittorrent WebUI configured to bypass authentication for whitelisted IPs
- The qbitwebui container/server IP added to qBittorrent's whitelist

**Example qBittorrent configuration:**
1. Go to Settings → Web UI
2. Enable "Bypass authentication for clients in whitelisted IP subnets"
3. Add your qbitwebui IP or subnet (e.g., 10.0.0.220 or 10.0.0.0/24)
4. In qbitwebui, uncheck "Require qBittorrent login" when adding the instance

## Docker

Pull from GitHub Container Registry:

```bash
docker pull ghcr.io/hawaaiianmiraclecreel/qbitwebui:latest
```

Run with standard networking:

```bash
docker run -d \
  --name qbitwebui \
  -p 3000:3000 \
  -e ENCRYPTION_KEY=your-secret-key-here \
  -v ./data:/data \
  ghcr.io/hawaaiianmiraclecreel/qbitwebui:latest
```

Or use docker-compose. Build locally:

```bash
docker compose up -d
```

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| ENCRYPTION_KEY | Yes | - | Min 32 chars, used to encrypt stored credentials |
| PORT | No | 3000 | Server port |
| DATABASE_PATH | No | ./data/qbitwebui.db | SQLite database location |
| SALT_PATH | No | ./data/.salt | Encryption salt file location |

## Development

```bash
export ENCRYPTION_KEY=$(openssl rand -hex 32)

bun install
bun run dev
```

## Tech Stack

React 19, TypeScript, Tailwind CSS v4, Vite, TanStack Query, Hono, SQLite, Bun

## Fork Changes

This fork adds:
- **Webapp authentication bypass** - Auto-login for LAN deployments
- **Optional qBittorrent authentication** - use_auth flag per instance
- **IP whitelist support** - Works with qBittorrent's authentication bypass feature
- **Database migration** - Automatic schema updates for use_auth column

Original project: [Maciejonos/qbitwebui](https://github.com/Maciejonos/qbitwebui)

## License
MIT
