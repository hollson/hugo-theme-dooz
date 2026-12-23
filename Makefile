all: help

## build@Build the example site
.PHONY: build
build:
	@cd exampleSite && hugo --gc --cleanDestinationDir --minify --themesDir "$$(dirname "$$(dirname "$$(pwd)")")" && echo "✅ example site built: exampleSite/public"

## run@Preview the example site locally (drafts included)
.PHONY: run
run:
	@cd exampleSite && hugo server -D --themesDir "$$(dirname "$$(dirname "$$(pwd)")")" --bind 0.0.0.0 -p 1314

## clean@Remove build output and caches
.PHONY: clean
clean:
	@rm -rf exampleSite/public exampleSite/resources exampleSite/.hugo_build.lock
	@echo "cleared exampleSite public, resources and build lock"

## draft@List draft posts
.PHONY: draft
draft:
	@grep -rine 'draft[=: ]+true' exampleSite/content/post || true

## help@Show this help
.PHONY: help
help: Makefile
	@echo "Usage:"
	@echo "  make [command]"
	@echo
	@echo "Available Commands:"
	@sed -n "s/^##//p" $< | column -t -s '@' | grep --color=auto "^[[:space:]][a-z]\+[[:space:]]"
	@echo
	@echo "Example Sites:"
	@echo "  https://dooz.mafool.com"
	@echo "  https://hollson.netlify.app"
	@echo "  https://dooz.hollson.workers.dev"
	@echo
