.PHONY: help audit audit-new dev mailpit build start lint typecheck commit-check arch openapi openapi-check i18n-check arch-graph arch-diagrams arch-diagrams-check lint-watch test test-unit test-integration i18n-extract i18n-compile test-watch test-coverage use-cases test-e2e test-e2e-headed test-e2e-docker test-e2e-demo format format-check precommit prepush dev-migrate-up dev-migrate-status dev-migrate-create dev-db-seed bootstrap-link dump-release-db screenshots load load-test install install-playwright clean clean-all docker-build check-and-format dev-db-reset test-e2e-ci docs docs-build docs-validate docs-dev docs-dev-build docs-dev-validate www

SHELL := /usr/bin/env bash

help:
	@printf "Available commands:\n"
	@printf "\nDevelopment:\n"
	@printf "  %-28s %s\n" "make dev"                "Start development server (Vite on PORT in front of the server)"
	@printf "  %-28s %s\n" "make mailpit"            "Start local mail server (for email in dev and tests)"
	@printf "  %-28s %s\n" "make precommit"          "Check the last change: its files, related tests and changed specs"
	@printf "  %-28s %s\n" "make prepush"            "Format, lint, typecheck, and run all tests (incl. e2e)"
	@printf "\nBuilding:\n"
	@printf "  %-28s %s\n" "make build"              "Build for production"
	@printf "  %-28s %s\n" "make start"              "Start production server"
	@printf "\nTesting:\n"
	@printf "  %-28s %s\n" "make test"               "Run all unit and integration tests"
	@printf "  %-28s %s\n" "make test-unit"          "Run unit tests only"
	@printf "  %-28s %s\n" "make test-integration"   "Run integration tests only"
	@printf "  %-28s %s\n" "make test-e2e"           "Run E2E tests (headless)"
	@printf "  %-28s %s\n" "make test-e2e-headed"    "Run E2E tests (headed, for local dev)"
	@printf "  %-28s %s\n" "make test-e2e-docker"    "Run E2E tests against the Docker image"
	@printf "  %-28s %s\n" "make test-e2e-demo"      "Run the demo spec against the demo image"
	@printf "  %-28s %s\n" "make test-watch"         "Run tests in watch mode"
	@printf "  %-28s %s\n" "make test-coverage"      "Run tests with coverage"
	@printf "  %-28s %s\n" "make use-cases"          "Report which tests cover which use case"
	@printf "\nLinting & Formatting:\n"
	@printf "  %-28s %s\n" "make lint"               "Run linter"
	@printf "  %-28s %s\n" "make lint-watch"         "Run linter in watch mode"
	@printf "  %-28s %s\n" "make typecheck"          "Run TypeScript type checking"
	@printf "  %-28s %s\n" "make commit-check"       "Check commit messages (RANGE=base..head or a jj revset, default origin/main..HEAD or trunk()..@)"
	@printf "  %-28s %s\n" "make arch"               "Check architecture rules (cycles, layer boundaries)"
	@printf "  %-28s %s\n" "make openapi"            "Regenerate openapi.json and the api-client types"
	@printf "  %-28s %s\n" "make openapi-check"      "Check openapi.json and the api-client match the API"
	@printf "  %-28s %s\n" "make i18n-check"         "Check the message catalogs are extracted and fully translated"
	@printf "  %-28s %s\n" "make arch-graph"         "Render the dependency graph to arch-graph.svg"
	@printf "  %-28s %s\n" "make arch-diagrams"      "Browse the architecture C4 diagrams (LikeC4)"
	@printf "  %-28s %s\n" "make arch-diagrams-check" "Check the LikeC4 diagram sources parse"
	@printf "  %-28s %s\n" "make format"             "Format code"
	@printf "  %-28s %s\n" "make format-check"       "Check code formatting"
	@printf "\nDatabase:\n"
	@printf "  %-28s %s\n" "make dev-migrate-up"     "Run migrations"
	@printf "  %-28s %s\n" "make dev-migrate-status" "Check migration status"
	@printf "  %-28s %s\n" "make dev-migrate-create" "Generate new migration"
	@printf "  %-28s %s\n" "make dev-db-seed"        "Reset dev database and seed dummy data (SEED_PROFILE=small|large)"
	@printf "  %-28s %s\n" "make screenshots"        "Recapture docs/screenshots/ (ARGS=\"name ...\" for some)"
	@printf "  %-28s %s\n" "make load"               "Background load for manual testing (USERS=1000 DURATION=15m)"
	@printf "  %-28s %s\n" "make load-test"          "~60 s load run with thresholds and consistency check"
	@printf "  %-28s %s\n" "make bootstrap-link"      "Print a single-use link that makes its visitor a site admin"
	@printf "  %-28s %s\n" "make dump-release-db"    "Record VERSION=vX.Y.Z's seeded DB as an upgrade-test fixture"
	@printf "\nDocumentation sites:\n"
	@printf "  %-28s %s\n" "make docs"               "Preview the docs in docs/public"
	@printf "  %-28s %s\n" "make docs-build"         "Build the public docs site into site/"
	@printf "  %-28s %s\n" "make docs-validate"      "Check the docs for broken links"
	@printf "  %-28s %s\n" "make docs-dev"           "Preview the developer docs in docs/dev"
	@printf "  %-28s %s\n" "make docs-dev-build"     "Build the developer docs site into dev-site/"
	@printf "  %-28s %s\n" "make docs-dev-validate"  "Check the developer docs for broken links"
	@printf "\nLanding page:\n"
	@printf "  %-28s %s\n" "make www"               "Build schellingboard.org into www-site/"
	@printf "\nDependencies:\n"
	@printf "  %-28s %s\n" "make install"            "Install dependencies"
	@printf "  %-28s %s\n" "make install-playwright" "Install Playwright browsers"
	@printf "\nDocker:\n"
	@printf "  %-28s %s\n" "make docker-build"       "Build Docker image (tagged with the working tree's version)"
	@printf "\nCleanup:\n"
	@printf "  %-28s %s\n" "make clean"              "Remove dev and build artifacts as well as test output"
	@printf "  %-28s %s\n" "make clean-all"          "Clean + remove node_modules"

install:
	bun install --frozen-lockfile

install-playwright: install
	bun x playwright install firefox

dev: dev-migrate-up install
	bun set-env.ts dev bun scripts/dev.ts

# `docker compose` only auto-reads `.env`, so point it at `.env.dev.local`
# instead — that way one file per clone carries MAILPIT_SMTP_PORT/MAILPIT_UI_PORT
# (and COMPOSE_PROJECT_NAME), letting several clones run mailpit side by side.
# The flag is conditional because compose errors out on a missing --env-file.
mailpit:
	docker compose -f docker-compose.dev.yml $(if $(wildcard .env.dev.local),--env-file .env.dev.local,) up mailpit

build: install
	bun x vite build apps/web
	bun scripts/build-server.ts

start: install
	bun set-env.ts production node dist/server/main.mjs

lint: install
	NODE_OPTIONS=--max-old-space-size=8192 bun x eslint --max-warnings 0 .

audit: install
	bun audit --audit-level=high

audit-new: install
	bun scripts/audit-new.ts $(BASE)

typecheck: install
	bun x tsc --noEmit
	bun x tsc -p packages/domain
	bun x tsc -p packages/contracts
	bun x tsc -p packages/api-client
	bun x tsc -b apps/web

DEPCRUISE := bun x depcruise apps db packages server utils emails tests scripts --config .dependency-cruiser.cjs

# Commit messages: conventional prefix, subject <= 72, body wrapped at 80.
# Pipe a draft message to `bun scripts/check-commit-messages.ts --stdin` first.
commit-check: install
	bun scripts/check-commit-messages.ts $(RANGE)

# Module-graph rules (cycles, layer boundaries) — the constraints eslint can't
# see, since it reads one file at a time. See docs/dev/architecture-rules.md.
arch: install arch-diagrams-check
	$(DEPCRUISE) --output-type err-long

# The committed API description and the client types generated from it; a stale
# copy of either fails precommit and CI (ADR 0012).
openapi: install
	bun x tsx scripts/run-bundled.ts scripts/openapi.ts

openapi-check: install
	bun x tsx scripts/run-bundled.ts scripts/openapi.ts --check

LIKEC4_DIR := docs/dev/architecture/diagrams

arch-diagrams: install
	bun x likec4 start $(LIKEC4_DIR)

arch-diagrams-check: install
	bun x likec4 validate $(LIKEC4_DIR)

# Writes a dependency graph to arch-graph.svg. Needs graphviz (`dot`).
arch-graph: install
	$(DEPCRUISE) --output-type dot | dot -T svg > arch-graph.svg

lint-watch: install
	watchexec -c -w apps -w server -w db -w packages -w utils -w tests "NODE_OPTIONS=--max-old-space-size=8192 bun x eslint --fix ."

i18n-extract: install
	cd apps/web && bun run i18n:extract

i18n-compile: install
	cd apps/web && bun run i18n:compile

i18n-check: install
	bun scripts/i18n-check.ts

test: install
	bun set-env.ts test bun x vitest run

test-unit: install
	bun set-env.ts test bun x vitest run tests/unit

test-integration: install
	bun set-env.ts test bun x vitest run tests/integration

test-watch: install
	bun set-env.ts test bun x vitest

test-coverage: install
	bun set-env.ts test bun x vitest run --coverage

use-cases: install
	bun set-env.ts test bun scripts/use-cases.ts

test-e2e: install-playwright
	bun set-env.ts test bun x playwright test

test-e2e-headed: install-playwright
	bun set-env.ts test bun x playwright test --headed

# Runs the suite against the production image instead of the host server — the
# release sanity check. Builds the image first unless IMAGE names one.
# Through set-env.ts so the script inherits the test credentials it has to
# hand to the container.
test-e2e-docker: install-playwright
	bun set-env.ts test bash scripts/e2e-docker.sh

# The demo spec (tests/e2e-demo) against the demo image; builds it unless IMAGE names one.
test-e2e-demo: install-playwright
	bash scripts/e2e-demo.sh

format: install
	bun x prettier --cache --write .

format-check: install
	bun x prettier --cache --check .

prepush: format lint arch openapi-check i18n-check typecheck test-coverage test-e2e

precommit: install-playwright
	bun scripts/precommit.ts

clean:
	rm -rf dist
	rm -f arch-graph.svg
	rm -f data.db data.db-wal data.db-shm data.test.db data.test.db-wal data.test.db-shm
	rm -rf playwright-report test-results playwright-results.json .e2e-docker
	rm -f tsconfig.tsbuildinfo
	rm -rf www-site dev-site
	rm -rf uploads uploads-test
	rm -rf coverage

# Not in `clean`: a flake hunt is hours of machine time, and its results are
# read days later when comparing a hunt from before a fix with one from after.
clean-all: clean
	rm -rf .flake-hunt
	rm -rf node_modules

dev-migrate-up: install
	bun set-env.ts dev bun x tsx scripts/run-migrations.ts

dev-migrate-status: install
	bun set-env.ts dev bun x drizzle-kit check

dev-migrate-create: install
	bun set-env.ts dev bun x drizzle-kit generate $(if $(NAME),--name $(NAME),)

bootstrap-link: install
	bun set-env.ts dev bun x tsx scripts/run-bundled.ts scripts/bootstrap-link.ts

dev-db-seed: install
	bun set-env.ts dev bun x tsx scripts/seed/seed-database.ts

# Recapture docs/screenshots/ against a throwaway seeded server; ARGS names shots.
screenshots: install
	bun x tsx scripts/screenshots/index.ts $(ARGS)

# Background load against a throwaway seeded server, to explore the UI meanwhile.
load: install
	bun x tsx scripts/load/index.ts --users $(or $(USERS),1000) --duration $(or $(DURATION),15m) $(ARGS)

# Short run with thresholds and a consistency check; not part of precommit.
load-test: install
	bun x tsx scripts/load/index.ts --users 200 --duration 60s --check $(ARGS)

# Once per release: the fixture the release-upgrade tests migrate forward.
# No set-env.ts — the script seeds a database of its own, in a worktree of the
# released version, and must not pick up this checkout's DATABASE_URL.
dump-release-db: install
	bun x tsx scripts/dump-release-db.ts $(VERSION)

# docs/public is the only copy of the documentation; released versions are
# rebuilt from git tags (see scripts/build-docs.sh), so these two targets see
# the working tree alone.
# DOCMD_CONTAINER is the only switch docmd offers for "don't open a browser";
# `make dev` doesn't either, so keep them consistent.
# docmd doesn't copy docs/screenshots/ or docs/logo/ (see the note above
# scripts/build-docs.sh), so those references 404 in the dev server unless we
# copy them into its output ourselves. `rm -rf site` first, then wait for
# docmd's own initial build to (re)create site/index.html, closes the race
# where our copy lands before docmd's fresh build and gets wiped by it.
docs: install
	@rm -rf site
	@( DOCMD_CONTAINER=true bun x docmd dev & \
	   pid=$$!; \
	   trap 'kill $$pid 2>/dev/null' INT TERM; \
	   until [ -f site/index.html ]; do sleep 0.2; done; \
	   cp -R docs/screenshots site/screenshots; \
	   rm -f site/screenshots/README.md; \
	   cp -R docs/logo site/logo; \
	   rm -f site/logo/README.md; \
	   wait $$pid )

docs-build: install
	bash scripts/build-docs.sh

docs-validate: install
	bun x docmd validate

# The developer docs are a second docmd project (docmd.dev.config.mjs) built
# from docs/dev, unversioned and published from main. See
# docs/dev/documentation.md § The developer docs site.
# The preview serves markdown only — the LikeC4 explorer and the embedded views
# are assembled by the build script, so use `make arch-diagrams` while editing
# the model and `make docs-dev-build` to see a view embedded in a page.
docs-dev: install
	@rm -rf dev-site
	@( DOCMD_CONTAINER=true bun x docmd dev -c docmd.dev.config.mjs & \
	   pid=$$!; \
	   trap 'kill $$pid 2>/dev/null' INT TERM; \
	   until [ -f dev-site/index.html ]; do sleep 0.2; done; \
	   cp -R docs/logo dev-site/logo; \
	   rm -f dev-site/logo/README.md; \
	   cp scripts/docmd-overrides.css dev-site/assets/css/docmd-overrides.css; \
	   wait $$pid )

docs-dev-build: install
	bash scripts/build-dev-docs.sh

docs-dev-validate: install
	bash scripts/validate-dev-docs.sh

# Hand-written HTML plus a copy step — no toolchain, so no `install` dependency.
# The output is static and link-relative; open www-site/index.html to preview.
www:
	bash scripts/build-www.sh

# Builds the image to publish, tagged :$VERSION. The build itself lives in the
# script because scripts/e2e-docker.sh has to run the identical one — see the
# comment there. Not via `docker compose build`: docker-compose.yml is the
# deployment file self-hosters copy and only names the published image.
docker-build:
	bash scripts/docker-build.sh

# Deprecated aliases (hidden from help) — remove after a deprecation period.
# They print a warning pointing to the new name, then run it.
check-and-format:
	@echo "⚠️  'make check-and-format' is deprecated; use 'make prepush'" >&2
	@$(MAKE) prepush

dev-db-reset:
	@echo "⚠️  'make dev-db-reset' is deprecated; use 'make dev-db-seed'" >&2
	@$(MAKE) dev-db-seed

test-e2e-ci:
	@echo "⚠️  'make test-e2e-ci' is deprecated; use 'make test-e2e'" >&2
	@$(MAKE) test-e2e
