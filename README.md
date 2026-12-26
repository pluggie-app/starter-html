# starter-html

A plain HTML and JavaScript app on Pluggie: no framework and no bundler. This is the skeleton of the
`html` kit: the collections, the environment sample and a build that checks the folder. The client
and sign-in arrive with `@pluggie/sdk`; this README changes then.

## Five minutes

1. Create the collections: `pluggie config apply -f pluggie.yaml`. It makes `todos`, readable and
   writable by the signed-in owner only.
2. Mint a publishable key for the environment: `pluggie tokens create --scope delivery`. It starts
   with `plg_pk_` and is safe in a page.
3. `cp .env.example .env` and fill in `PLUGGIE_ENVIRONMENT` and `PLUGGIE_PUBLISHABLE_KEY`.
4. `npm run build` checks the folder.

## API reference

On your Pluggie site (`https://pluggie.app`, or your own origin): [`/docs/api`](https://pluggie.app/docs/api) and `/docs/api/<service id>`; OpenAPI at `/api-reference/openapi/all.json`; Postman at `/api-reference/postman/all.postman_collection.json` with `/api-reference/postman/pluggie.postman_environment.json` (set `baseUrl` and `token` to your own).

## License

MIT
