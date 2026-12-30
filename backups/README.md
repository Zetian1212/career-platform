# Database changes

`2026-12-30-resume-update.sql`: the one-transaction update that brought the production content on RDS `career-platform-db-r1` in line with the 2026 resume. Run with:

```sh
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f backups/2026-12-30-resume-update.sql
```

Database dumps are kept offline, not in this repository.
