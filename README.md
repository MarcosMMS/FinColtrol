# FinColtrol

Monorepo inicial para a aplicação de controle financeiro.

## Estrutura

- `backend/` - API Python com FastAPI, SQLAlchemy e PostgreSQL.
- `mobile/` - App móvel Expo com React Native e TypeScript.

## Backend

### Instalação

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### Execução

```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

A API estará disponível em `http://localhost:8000`.
Rota de healthcheck:

- `GET /healthcheck`

## Mobile

### Instalação

```bash
cd mobile
npm install
```

### Execução

```bash
cd mobile
npm run start
```



