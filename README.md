# Python User Collection

A simple user directory app built with FastAPI and React. You can add users, view the list, search by ID, and edit user details.

## Docker Hub images

- Frontend — [`sauarv/user-collection-frontend:latest`](https://hub.docker.com/r/sauarv/user-collection-frontend)
- Backend — [`sauarv/user_collection-backend:latest`](https://hub.docker.com/r/sauarv/user_collection-backend)

## Build from the GitHub repo

The included [docker-compose.yaml](docker-compose.yaml) builds both images from source. Clone the repo and run it with Compose.

```sh
git clone https://github.com/SauravDevRatan/python-user-collection.git
cd python-user-collection
docker compose up --build -d
```

## Open the app

Open the [app](http://localhost:5173) or the [API docs](http://localhost:8080/docs). To stop the app, run `docker compose down` from the same folder you started it in.
