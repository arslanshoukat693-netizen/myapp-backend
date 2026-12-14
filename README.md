# Backend (Node + Express + PostgreSQL)

## APIs
| Method | Route          | Body                | Jawab |
|--------|----------------|---------------------|-------|
| GET    | /api/health    |                     | database status |
| GET    | /api/tasks     |                     | tasks list |
| POST   | /api/tasks     | {"title":"abc"}     | 201 |
| PATCH  | /api/tasks/:id | {"done":true}       | updated task |
| DELETE | /api/tasks/:id |                     | 204 |

## VM par chalana (Ubuntu)
    sudo apt-get update
    sudo apt-get install -y docker.io docker-compose-v2 git
    git clone https://github.com/YOUR_USERNAME/myapp-backend.git
    cd myapp-backend
    cp .env.example .env
    nano .env            # DB_PASSWORD badlein
    sudo docker compose up -d --build
    curl http://localhost:3000/api/health

VM ke Networking mein port 3000 allow karein.

## VM par npm install (assignment task)
Node install karne ke baad isi folder mein `npm install` chalayein.

## HTTPS (frontend jodne ke liye)
1. VM ke Public IP > Configuration mein DNS name label dein.
2. Ports 80 aur 443 allow karein.
3. `.env` mein DOMAIN=<wo DNS name>
4. sudo docker compose --profile https up -d --build

## Note
- DB_PASSWORD pehli dafa chalne se pehle set karein; baad mein badalne se purana password hi rehta hai.
- Logs: sudo docker compose logs -f
