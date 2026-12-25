# Aalij.dev

Personal portfolio website for **Hussien Ghazal** ([aalij.dev](https://aalij.dev)).

## Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS, Lucide Icons
- **Deployment:** Multi-stage Docker build + Nginx

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Docker

```bash
npm run build
docker build -t aalij-dev .
docker run -p 8080:80 aalij-dev
```

## Links

- Website: [https://aalij.dev](https://aalij.dev)
- LinkedIn: [hussien-ghazal-548813286](https://www.linkedin.com/in/hussien-ghazal-548813286/)
- Email: hussien.ghazal98@gmail.com
