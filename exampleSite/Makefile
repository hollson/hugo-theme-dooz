all: help

NEW_IN_GOALS := $(filter new,$(MAKECMDGOALS))
ifneq ($(NEW_IN_GOALS),)
NEW_ARGS := $(filter-out new,$(MAKECMDGOALS))
endif
ifneq ($(strip $(NEW_ARGS)),)
$(NEW_ARGS):
	@:
endif

TEMPLATES := $(basename $(notdir $(wildcard archetypes/*.md)))

## new <title>@Create a new post
.PHONY:new
new:
	@name="$(NEW_ARGS)"; kind="$(or $(kind),post)"; \
	if [ -z "$$name" ]; then \
	  echo "Usage: make new <file> [kind=post|note|guide|design|mood|wxchat]"; exit 1; \
	fi; \
	case "$$name" in *.md) ;; *) name="$$name.md" ;; esac; \
	if [ ! -f "archetypes/$$kind.md" ] && [ ! -f "themes/hugo-theme-dooz/archetypes/$$kind.md" ]; then \
	  echo "- no $$kind archetype, fallback to post"; kind=post; \
	fi; \
	hugo new content "post/$$name" --kind "$$kind"

## build@Build static content
.PHONY:build
build:
	@hugo --gc --cleanDestinationDir --minify && echo "✅ Site built: public"

# Asset check: move unreferenced images into .trash (hidden from make help)
.PHONY:clean-assets
clean-assets:
	@bash scripts/resource-clean.sh

## clean@Clean cache and temp files
.PHONY:clean
clean: clean-assets
	@rm -rf ./bin ./logs ./log ./cache ./pid ./release ./debug ./tmp ./temp ./public ./resources .hugo_build.lock
	@rm -rf ./vendor/*
	@echo "✅ Cleaned"

## draft@List draft posts
.PHONY:draft
draft:
	@grep -rine 'draft= true' ./content/post || echo "No draft posts"

## run@Run the dev server
.PHONY:run
run:
	@rm -rf ./public
	@sleep 1 && open "http://127.0.0.1:1313" &
	@hugo -D -F server --bind 0.0.0.0 -p 1313

## pull@Pull code and submodules
.PHONY:pull
pull:
	@git pull
	@git submodule update --init --recursive
	@echo "✅ Code and submodules updated"

## publish@Publish the blog
.PHONY:publish
publish:
	@bash scripts/publish-menu.sh

## help@Show this help
.PHONY:help
help:Makefile
# Bold blue text
	@echo "\033[1;34m---- ⭐️⭐️⭐️ Hugo blog workflow commands ⭐️⭐️⭐️ --- \033[0m"
	@echo "Usage:"
	@echo "  make [command]"
	@echo
	@echo "Available Commands:"
	@sed -n "s/^##//p" $< | column -t -s '@' | grep --color=auto "^[[:space:]][a-z]\+[[:space:]]"
	@echo
	@echo "Examples:"
	@echo "  make new hello.md"
	@echo "  make new hello.md kind=guide"
	@echo "  make run"
	@echo "  make build"
	@echo "  make publish"
	@echo
	@echo "For more to see https://github.com/hollson"


# ---------------------------------------------------------------------------
# deploy-vps: legacy self-hosted deploy flow, hidden from make help
# ---------------------------------------------------------------------------

.PHONY:deploy-vps
deploy-vps:
	@rm -rf ./public/*
	@hugo --minify -v --baseURL=http://www.mafool.com
	@rm -f mafool-blog.tar.gz
	@tar -zcvf mafool-blog.tar.gz public
	@scp mafool-blog.tar.gz root@www.mafool.com:/srv/www/
	@ssh root@www.mafool.com 'rm -rf /srv/www/mafool-blog'
	@ssh root@www.mafool.com 'cd /srv/www && tar -zxvf mafool-blog.tar.gz && mv public mafool-blog && nginx -s reload'
	@rm -f mafool-blog.tar.gz
	@echo "✅ Deployed to www.mafool.com"
