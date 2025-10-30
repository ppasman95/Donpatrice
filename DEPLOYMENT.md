# Deployment Guide for Pat's Coffee Bar

## Docker Deployment

### Quick Start

1. **Build and run with Docker Compose:**
```bash
docker-compose up -d
```

The app will be available at `http://localhost:8080`

2. **Or build and run manually:**
```bash
# Build the Docker image
docker build -t patscoffeebar .

# Run the container
docker run -d -p 8080:80 --name patscoffeebar patscoffeebar
```

### Deploy to Your Server

1. **Copy your project to the server:**
```bash
# Using rsync
rsync -avz --exclude 'node_modules' --exclude 'dist' . user@yourserver:/path/to/patscoffeebar/

# Or using git
git push origin main
# Then on server: git pull
```

2. **On your server, run:**
```bash
cd /path/to/patscoffeebar
docker-compose up -d
```

3. **Access your app:**
- Customer view: `http://yourserver:8080`
- Barista view: `http://yourserver:8080/barista`

### Useful Docker Commands

```bash
# Stop the container
docker-compose down

# View logs
docker-compose logs -f

# Rebuild after changes
docker-compose up -d --build

# Stop and remove everything
docker-compose down -v
```

### Custom Port

To use a different port, edit `docker-compose.yml`:
```yaml
ports:
  - "3000:80"  # Change 3000 to your desired port
```

### Production Tips

1. **Use a reverse proxy (nginx/Caddy) for HTTPS:**
```nginx
server {
    listen 443 ssl;
    server_name coffee.yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

2. **Auto-restart on server reboot:**
The `restart: unless-stopped` in docker-compose.yml handles this automatically.

3. **Update the app:**
```bash
git pull
docker-compose up -d --build
```

## Alternative: Deploy to Cloud

### Fly.io
```bash
fly launch
fly deploy
```

### Railway
1. Connect your GitHub repo
2. Railway will auto-detect and deploy

### Vercel/Netlify
These platforms can host the static build:
```bash
npm run build
# Upload the 'dist' folder
```
