Wallet
======

## Getting started

```sh
make up     # docker compose up (database + app replicas behind nginx)
make down   # stop and remove containers and volumes
```

Or:

```sh
docker compose up --build
```

- Use `make up background=yes` to run in the background. Add `log=yes` to follow all logs.
- Both replicas reload changes in `src/`. Run `make logs` to follow them.
- See `prisma/schema.prisma` for the models and `prisma/migrations/` for the data.
- For local editor types, optionally run `npm ci` with Node.js 24.
- Run `make down` to stop the services. The database is preserved.

## Query results

### Alice

```json
{
    "data": {
        "user": {
            "name": "Alice",
            "accounts": [
                {
                    "available": 5408.18,
                    "balance": 5723.68,
                    "currency": "USD",
                    "id": 101
                },
                {
                    "available": 301.23,
                    "balance": 501.23,
                    "currency": "USD",
                    "id": 102
                },
                {
                    "available": 972.62,
                    "balance": 972.62,
                    "currency": "EUR",
                    "id": 103
                },
                {
                    "available": 0,
                    "balance": 0,
                    "currency": "GBP",
                    "id": 104
                }
            ]
        }
    }
}
```

### Bob

```json
{
    "data": {
        "user": {
            "name": "Bob",
            "accounts": [
                {
                    "available": 560.57,
                    "balance": 620.57,
                    "currency": "USD",
                    "id": 201
                },
                {
                    "available": 309.4,
                    "balance": 309.4,
                    "currency": "EUR",
                    "id": 202
                },
                {
                    "available": 116.67,
                    "balance": 150,
                    "currency": "EUR",
                    "id": 203
                }
            ]
        }
    }
}
```

### Charlie

```json
{
    "data": {
        "user": {
            "name": "Charlie",
            "accounts": [
                {
                    "available": 1047.23,
                    "balance": 1047.23,
                    "currency": "USD",
                    "id": 301
                },
                {
                    "available": 0,
                    "balance": 0,
                    "currency": "GBP",
                    "id": 302
                }
            ]
        }
    }
}
```

<div align="right">
  <p>Frontend for the souls<br>Backend for the people</p>
</div>
