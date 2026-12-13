.PHONY: install build typecheck test lint lint-fix format format-check check clean

install:
	bun install

build:
	bun run build

typecheck:
	bun run typecheck

test:
	bun run test

lint:
	bun run lint

lint-fix:
	bun run lint:fix

format:
	bun run format

format-check:
	bun run format:check

check:
	bun run check

clean:
	bun run clean
