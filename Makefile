# SPDX-FileCopyrightText: © opening_hours.js contributors
# SPDX-License-Identifier: LGPL-3.0-only
## vim: foldmarker={{{,}}} foldlevel=0 foldmethod=marker spell:

SHELL := /bin/bash -o nounset -o pipefail -o errexit
MAKEFLAGS += --no-builtin-rules
.SUFFIXES:

## Variables {{{
NODEJS  ?= node
SEARCH  ?= opening_hours
VERBOSE ?= 1
RELEASE_OPENPGP_FINGERPRINT ?= C505B5C93B0DB3D338A1B6005FE92C12EE88E1F0

## Data source variables {{{
OH_RELATED_TAGS ?= scripts/related_tags.txt
STATS_FOR_BOUNDARIES ?= scripts/stats_for_boundaries.txt

API_URL_TAGINFO  ?= https://taginfo.openstreetmap.org/api
API_URL_OVERPASS ?= https://overpass-api.de/api
# GnuTLS: A TLS warning alert has been received.
# GnuTLS: received alert [112]: The server name sent was not recognized

TMP_QUERY ?= tmp_query.op
OVERPASS_QUERY_KEY_FILTER_CMD ?= cat
OVERPASS_QUERY_TIMEOUT ?= 4000
# OVERPASS_QUERY_TIMEOUT ?= 1000
## The public server asks for a user agent which names the application.
OVERPASS_USER_AGENT ?= opening_hours.js-statistics (+https://github.com/opening-hours/opening_hours.js)
## Only 429, 502, 503 and 504 are retried. The wait doubles after every try, starting with OVERPASS_RETRY_WAIT seconds.
## The operators ask to wait at least 30 seconds after a 429.
OVERPASS_QUERY_TRIES ?= 4
OVERPASS_RETRY_WAIT ?= 30
OVERPASS_QUERY_STOP_AFTER_TIME_HOUR ?= 11
# OVERPASS_QUERY_STOP_AFTER_TIME_HOUR ?= -1
## Stop the make process gracefully after 14:00. Intended for cron which start at night.
OVERPASS_QUERY_USE_REGEX ?= 0
# Using regular expressions for querying areas is still slow
# https://github.com/drolbr/Overpass-API/issues/59#issuecomment-54013988
# Benchmarks:
# 7:54.68: make export♡ISO3166-2♡DE-SL♡2015-04-09T00:00:00.json -B OVERPASS_QUERY_USE_REGEX=1
# 0:35.04: make export♡ISO3166-2♡DE-SL♡2015-04-09T00:00:00.json -B OVERPASS_QUERY_USE_REGEX=0
# The query without regular expressions also returns more results …
# Use the log feature of real_test.mjs for this.

REMOVE_DATA_AFTER_STATS_GEN ?= 1
# REMOVE_DATA_AFTER_STATS_GEN ?= 0
START_DATE ?= now
# START_DATE ?= now - 1 day
DAYS_INCREMENT ?= 1
HOURS_INCREMENT ?= 1
## }}}

MAKE_OPTIONS ?= --no-print-directory

CHECK_LANG ?= 'en'
## }}}

.PHONY: default
default: list

## help {{{
.PHONY: list
# List all available targets in the Makefile by:
# 1. Using grep to find lines that start with non-comment, non-whitespace chars and contain ':'
# 2. Extracting the target names before the ':' using cut
# 3. Sorting the target names alphabetically
# 4. Adding 4 spaces indentation at the start of each line for pretty printing
# 5. Removing duplicate lines using uniq
list:
	@echo "This Makefile has the following targets:"
	@grep '^[^#[:space:]].*:' Makefile \
		| cut -d: -f1 \
		| sort \
		| sed 's/^/    /' \
		| uniq
## }}}

## defaults {{{
.PHONY: build
build: build/opening_hours+deps.min.js site/js/main.bundle.js

.PHONY: generate-locale-resolver-layers
generate-locale-resolver-layers:
	$(NODEJS) scripts/gen_locale_resolver_layers.mjs

build/opening_hours.js \
build/opening_hours.min.js \
build/opening_hours.esm.mjs \
build/opening_hours+deps.js \
build/opening_hours+deps.min.js \
site/js/main.bundle.js &: src/index.js src/tokenizer.mjs src/osm-tag-defaults.mjs \
src/word-error-correction.mjs src/prettify-helpers.mjs src/variable-times.mjs src/holidays/generated-openholidays.mjs \
src/locales/i18n.js src/locales/translations.yaml src/locales/word_error_correction.yaml \
src/locale-resolver/normalize.mjs src/locale-resolver/region-languages.mjs src/locale-resolver/resolver.mjs \
src/locale-resolver/layers.json site/js/main.js site/js/helpers.js \
site/js/i18n-resources.js site/js/opening_hours_table.js generate-locale-resolver-layers
	node_modules/.bin/rollup -c

.PHONY: check
check: qa-quick check-fast check-package.json

.PHONY: check-full
check-full: clean check-all-diff check-package.json lint check-holidays check-holiday-state-codes check-nominatim-cache check-translations

.PHONY: benchmark
benchmark: benchmark-opening_hours.min.js

.PHONY: clean
clean: osm-tag-data-rm
	rm -rf build
	rm -f site/js/main.bundle.js site/js/main.bundle.js.map
	rm -f README.html
	rm -f taginfo_sources.json

.PHONY: osm-tag-data-rm
osm-tag-data-rm: osm-tag-data-taginfo-rm osm-tag-data-overpass-rm
## }}}

## dependencies {{{
.PHONY: dependencies-get
dependencies-get: package.json
	git submodule update --init --recursive
	npm install

.PHONY: update-dependency-versions
update-dependency-versions: package.json
	npm run check-updates

.PHONY: list-dependency-versions
list-dependency-versions: package.json
	npm list | egrep '^.─'
## }}}

taginfo.json: scripts/related_tags.txt scripts/gen_taginfo_json.mjs taginfo_template.json
	node scripts/gen_taginfo_json.mjs --key-file "$<" --template-file ./taginfo_template.json > "$@"

## docs {{{
README.html: README.md

.PHONY: doctoc
doctoc:
	npm run readme
## }}}

## Build files which are needed to host the evaluation tool on a webserver.
.PHONY: ready-for-hosting
ready-for-hosting: dependencies-get build/opening_hours+deps.min.js site/js/main.bundle.js

## command line programs {{{
.PHONY: run-regex_search
run-regex_search: export.$(SEARCH).json ./build/opening_hours.esm.mjs ./scripts/regex_search.mjs
	$(NODEJS) ./scripts/regex_search.mjs "$<"

.PHONY: run-interactive_testing
run-interactive_testing: ./scripts/interactive_testing.mjs ./build/opening_hours.esm.mjs
	$(NODEJS) "$<" --locale "$(CHECK_LANG)"
## }}}

## source code QA {{{
.PHONY: lint
lint:
	npm run lint

.PHONY: qa-quick
qa-quick: qa-phrases-to-avoid

.PHONY: qa-phrases-to-avoid
qa-phrases-to-avoid:
	! git --no-pager grep --ignore-case 'input[ ]tolerance'

## }}}

## software testing {{{

.PHONY: check-all
check-all: check-package.json check-test check-all-diff osm-tag-data-update-check

.PHONY: check-test
check-test: check-opening_hours.js

.PHONY: check-translations
check-translations:
	$(NODEJS) scripts/check_translations.mjs

.PHONY: check-fast
check-fast: check-diff-opening_hours.js

.PHONY: check-all-diff
check-all-diff: check-all-lang-diff check-diff-opening_hours.js

# Compare parser test results with the reference logs for each test language.
.PHONY: check-all-lang-diff
check-all-lang-diff:
	@for lang in en de; do \
		$(MAKE) $(MAKE_OPTIONS) "CHECK_LANG=$$lang" check-diff-opening_hours.js || exit 1; \
	done

# .PHONY: check-opening_hours.js check-opening_hours.min.js
## Does not work
check-opening_hours.js:
check-opening_hours.min.js:

check-diff-%: build/% test/test.mjs
	@rm -rf "test/test.$(CHECK_LANG).log"
	@echo "Testing to reproduce test/test.$(CHECK_LANG).log using $<."
	@FORCE_COLOR=true $(NODEJS) test/test.mjs --library-file "$<" --locale $(CHECK_LANG) 1> test/test.$(CHECK_LANG).log 2>&1 || true; \
	if git diff --quiet --exit-code HEAD -- "test/test.$(CHECK_LANG).log"; then \
		echo "Test results for $< ($(CHECK_LANG)) are exactly the same as on development system. So far, so good ;)"; \
	else \
		echo "Test results for $< ($(CHECK_LANG)) produced a different output then the output of the current HEAD. Checkout the following diff."; \
	fi
	@sh -c 'git --no-pager diff --exit-code -- "test/test.$(CHECK_LANG).log"'

check-o%.js: build/o%.js test/test.mjs
	$(NODEJS) test/test.mjs --library-file "$<"


.PHONY: osm-tag-data-taginfo-check
osm-tag-data-taginfo-check: scripts/real_test.mjs build/opening_hours.esm.mjs osm-tag-data-get-taginfo
	$(NODEJS) scripts/check_for_new_taginfo_data.mjs --exit-code-not-new 0
	@grep -v '^#' $(OH_RELATED_TAGS) | while read key; do \
		$(NODEJS) "$<" $(REAL_TEST_OPTIONS) --map-bad-oh-values --ignore-manual-values "export.$$key.json"; \
	done

.PHONY: osm-tag-data-update-check
.SILENT : osm-tag-data-update-check
osm-tag-data-update-check: osm-tag-data-update-taginfo osm-tag-data-taginfo-check

benchmark-opening_hours.js:
benchmark-opening_hours.min.js:

# .PHONY: benchmark
benchmark-%.js: build/%.js scripts/benchmark.mjs
	$(NODEJS) scripts/benchmark.mjs "../$<"

.PHONY: check-package.json
check-package.json: package.json
	./node_modules/.bin/package-json-validator-cli --warnings --recommendations --filename "$<"

.PHONY: check-holidays
check-holidays: check-nominatim-cache build/opening_hours.esm.mjs
	$(NODEJS) scripts/check_holidays.mjs

.PHONY: check-holiday-state-codes
check-holiday-state-codes: scripts/check_holiday_state_codes.mjs
	$(NODEJS) scripts/check_holiday_state_codes.mjs

.PHONY: check-nominatim-cache
check-nominatim-cache: scripts/check_nominatim_cache.mjs
	$(NODEJS) scripts/check_nominatim_cache.mjs

## }}}

## release {{{
# See CONTRIBUTING.md "Releasing"

.PHONY: release-prepare
release-prepare: package.json taginfo.json check-holidays doctoc check

.PHONY: release-local
release-local: package.json
	npx commit-and-tag-version
	$(MAKE) $(MAKE_OPTIONS) release-local-resign-tag

# Recreate git tag signed with release key because commit-and-tag-version cannot use a different key for signing the tag.
.PHONY: release-local-resign-tag
release-local-resign-tag: package.json
	git tag --delete "v$(shell jq --raw-output '.version' $<)"
	git tag --sign --local-user="$(RELEASE_OPENPGP_FINGERPRINT)" --message="chore(release): $(shell jq --raw-output '.version' $<)" "v$(shell jq --raw-output '.version' $<)"

# "build" target currently does not guarantee correctness [1].
# GNU make is not the right tool for this so we just force make as workaround.
#
# [1]: https://bazel.build/reference/glossary#correctness
.PHONY: release-publish
release-publish:
	$(MAKE) $(MAKE_OPTIONS) --always-make build
	git push --follow-tags origin
	npm publish
	@echo "Manually create release on https://github.com/opening-hours/opening_hours.js/releases"
	# $(MAKE) $(MAKE_OPTIONS) publish-website-on-all-servers

.PHONY: release
release: release-prepare release-local release-publish
## }}}

## OSM data from taginfo {{{

.PHONY: osm-tag-data-taginfo-rm
osm-tag-data-taginfo-rm:
	rm -f export.*.json

.PHONY: osm-tag-data-update-taginfo
osm-tag-data-update-taginfo: taginfo_sources.json osm-tag-data-taginfo-rm osm-tag-data-get-taginfo

## Always refresh
.PHONY: taginfo_sources.json
taginfo_sources.json:
	$(NODEJS) scripts/check_for_new_taginfo_data.mjs

.PHONY: osm-tag-data-get-taginfo
osm-tag-data-get-taginfo: $(OH_RELATED_TAGS)
	@grep -v '^#' "$<" | while read location; do \
		$(MAKE) $(MAKE_OPTIONS) "export.$$location.json"; \
	done

# Testing:
export.happy_hours.json:
export.opening_hours.json:
export.lit.json:

# Downloads taginfo data for the specified key.
# By default, all values are downloaded. To limit:
# make osm-tag-data-taginfo-check MAX_VALUES=10000
export.%.json:
	@$(NODEJS) scripts/download_taginfo_data.mjs "$@" "$(shell echo "$@" | sed 's/^export\.\(.*\)\.json/\1/;s/\\//g' )" "$(MAX_VALUES)"
## }}}

## OSM data from the overpass API {{{
# The public server has a fair use policy: https://dev.overpass-api.de/overpass-doc/en/preface/commons.html
# Users are expected to send at most about 10000 requests and download less than about 1 GB per day.
# A full run over all regions downloads several hundred MB, so run it rarely, not several times a day.
# Addresses which ignore 429 answers, send many requests or run several queries at once get banned
# automatically for an unknown time. Connections are then refused (curl: "Connection refused").
# Run one query at a time (no `make -j`) and use API_URL_OVERPASS for an own instance.
# Before running large imports check the load of the overpass API:
# * https://overpass-api.de/munin/localdomain/localhost.localdomain/load.html
# * https://overpass-api.de/munin/localdomain/localhost.localdomain/osm_db_request_count.html

## The value separator is ♡ because it is not expected that this appears anywhere else in the tags and it works with GNU make.
## Unfortunately, it does not work with cut, but that problem can be solved.

# Used for testing:
export♡ISO3166-2♡DE-SL.json:
export♡name♡Erlangen.json:
export♡name♡Leutershausen.json:

## make export♡ISO3166-2♡DE-SL♡2015-04-09T00:00:00.json -B

# export♡name♡Leutershausen♡2015-04-09T00:00:00.json:
## Can be used to import data from a specific date.

# grep --quiet "^$$timestamp"
# The grep would lead to wrong results if Z is present in the timestamp because
# the stats files contain milliseconds as well.

## Generate OverpassQL and execute it.
.PRECIOUS: export♡%.json
export♡%.json: scripts/real_test.mjs $(OH_RELATED_TAGS)
	@timestamp="$(shell echo "$@" | sed 's/♡/\x0/g;s/\.json$$//;' | cut -d '' -f 4)"; \
		boundary_key="$(shell echo "$@" | sed 's/♡/\x0/g;s/\.json$$//;' | cut -d '' -f 2)"; \
		boundary_value="$(shell echo "$@" | sed 's/♡/\x0/g;s/\.json$$//;' | cut -d '' -f 3)"; \
		if [ -z "$$timestamp" ]; then \
			timestamp="$(shell date '+%F')T00:00:00"; \
		fi; \
		stats_timestamp="$$($(NODEJS) -e 'console.log(new Date(process.argv[1]).toISOString().slice(0, 19))' "$$timestamp")"; \
		queried_tags="$$(grep -v '^#' $(OH_RELATED_TAGS) | $(OVERPASS_QUERY_KEY_FILTER_CMD) || true) no_data_returned"; \
		already_processed=0; \
		for tag in $$queried_tags; do \
			if grep --quiet "^$$stats_timestamp" "export♡$$tag♡$$boundary_key♡$$boundary_value♡stats.csv" 2>/dev/null; then \
				already_processed=1; \
			fi; \
		done; \
		if [ "$$already_processed" -eq "1" ]; then \
			if [ "$(VERBOSE)" -eq "1" ]; then \
				echo "Skipping. Timestamp ($$timestamp) already present in statistical data for $${boundary_key}=$${boundary_value}." 1>&2; \
			fi; \
		else \
			output_file="$(shell echo "$@" | sed 's/\\//g' )"; \
			output_tmp="$$output_file.$$$$.tmp"; \
			query_file="$(TMP_QUERY).$$$$"; \
			trap 'rm -f "$$query_file" "$$output_tmp"' EXIT; \
			( \
			echo -n "[date:\"$$timestamp\"]"; \
			echo "[out:json][timeout:$(OVERPASS_QUERY_TIMEOUT)];"; \
			echo "area[\"type\"=\"boundary\"][\"$$boundary_key\"=\"$$boundary_value\"];"; \
			echo 'foreach('; \
			for type in node way; do \
			if [ "$(OVERPASS_QUERY_USE_REGEX)" -eq "1" ]; then \
				echo -n "    $$type(area)[~\"^("; \
				(grep -v '^#' $(OH_RELATED_TAGS) | while read key; do \
					echo -n "$$key|"; \
				done) | sed 's/|$$//;'; \
				echo ")$$\"~\".\"]->.t; .t out tags;"; \
			else \
				grep -v '^#' $(OH_RELATED_TAGS) | $(OVERPASS_QUERY_KEY_FILTER_CMD) | while read key; do \
						echo "    $$type(area)[\"$$key\"]->.t; .t out tags;"; \
				done; \
			fi; \
				done; \
			echo ");" ) > "$$query_file"; \
			if [ "$(VERBOSE)" -eq "1" ]; then \
				echo "Executing query:"; \
				cat "$$query_file" | sed 's/^/    /;'; \
			fi; \
			rm -f "$$output_tmp"; \
			attempt=1; \
			retry_wait=$(OVERPASS_RETRY_WAIT); \
			while :; do \
				http_status="$$(curl --silent --show-error --user-agent "$(OVERPASS_USER_AGENT)" --data-binary "@$$query_file" --output "$$output_tmp" --write-out '%{http_code}' "$(API_URL_OVERPASS)/interpreter")" || http_status=000; \
				if [ "$$http_status" = "200" ]; then \
					break; \
				fi; \
				case "$$http_status" in 429|502|503|504) retry=1;; *) retry=0;; esac; \
				if [ "$$retry" -eq "0" ] || [ "$$attempt" -ge "$(OVERPASS_QUERY_TRIES)" ]; then \
					echo "Overpass API request failed with HTTP status $$http_status (try $$attempt)." >&2; \
					exit 1; \
				fi; \
				echo "Overpass API answered with HTTP status $$http_status. Retrying in $$retry_wait s (try $$attempt of $(OVERPASS_QUERY_TRIES))." >&2; \
				sleep "$$retry_wait"; \
				retry_wait=$$((retry_wait * 2)); \
				attempt=$$((attempt + 1)); \
			done; \
			echo "Downloaded $$(wc -c < "$$output_tmp") bytes in $$SECONDS s."; \
			mv "$$output_tmp" "$$output_file"; \
			$(NODEJS) "$<" $(REAL_TEST_OPTIONS) --map-bad-oh-values "$$output_file" || { rm -f "$$output_file"; exit 1; }; \
			find . -name "export♡*♡$$boundary_key♡$$boundary_value♡stats.csv" | while read file; do \
				sort --numeric-sort "$$file" > "$$file.tmp" && \
				mv "$$file.tmp" "$$file"; \
			done; \
			if [ "$(REMOVE_DATA_AFTER_STATS_GEN)" -eq "1" ]; then \
				$(MAKE) $(MAKE_OPTIONS) osm-tag-data-overpass-rm; \
			fi; \
		fi

.PHONY: osm-tag-data-overpass-rm
osm-tag-data-overpass-rm:
	rm -f export♡*.json

.PHONY: osm-tag-data-overpass-kill-queries
osm-tag-data-overpass-kill-queries:
	curl "$(API_URL_OVERPASS)/kill_my_queries"

## }}}

## OSM data via a SQL query against PostgreSQL {{{
## Thanks to walter nordmann
# select 'N'||osm_id id,
# 	  cab.localname,
# 	  poi.tags->'opening_hours' opening_hours
#  from planet_osm_point poi,
# 	  collected_admin_boundaries cab
# where poi.way && (select way from collected_admin_boundaries where id=51477)
#   and st_contains((select way from collected_admin_boundaries where id=51477),poi.way)
#   and poi.tags ? 'opening_hours'
#   and cab.admin_level = '4'
#   and cab.type='admin'
#   and st_contains(cab.way,poi.way)
# union
# select case when osm_id > 0 then 'W'||osm_id else 'R'||osm_id end id,
# 	  cab.localname,
# 	  cab.tags->'opening_hours' opening_hours
#  from planet_osm_polygon poi,
# 	  collected_admin_boundaries cab
# where poi.pointonsurface && (select way from collected_admin_boundaries where id=51477)
#   and st_contains((select way from collected_admin_boundaries where id=51477),poi.pointonsurface)
#   and poi.tags ? 'opening_hours'
#   and cab.admin_level = '4'
#   and cab.type='admin'
#   and st_contains(cab.way,poi.way)
# ;
## }}}

## generate statistics {{{

# Generated CSV files are consumed by https://github.com/ypid/opening_hours-statistics.
# Keep this workflow compatible with that project.

## The cronjobs run on the server of https://openingh.openstreetmap.de/ (everest.openstreetmap.de as of 2026-12).
# m h  dom mon dow   command
# 12 22    * * *       cd oh-stats/ && make osm-tag-data-gen-stats-cron-overpass > cron.22.log 2>&1
# 48 02    * * *       cd oh-stats/ && make osm-tag-data-gen-stats-cron-taginfo > cron.02.log 2>&1
# 48 06    * * *       cd oh-stats/ && make osm-tag-data-gen-stats-cron-taginfo > cron.06.log 2>&1
.PHONY: osm-tag-data-gen-stats-cron-taginfo
osm-tag-data-gen-stats-cron-taginfo: real_test.opening_hours.stats.csv
	date
	$(MAKE) $(MAKE_OPTIONS) 'REAL_TEST_OPTIONS=--punchcard' osm-tag-data-gen-stats > cron_taginfo.log 2>&1
	git commit --all --message 'Generated stats.'
	git push

.PHONY: osm-tag-data-gen-stats-cron-overpass
osm-tag-data-gen-stats-cron-overpass:
	date
	$(MAKE) $(MAKE_OPTIONS) osm-tag-data-gen-stats-overpass-n-days-back DAYS_BACK=120 >> cron_overpass.1.log 2>&1
	git add export♡*♡stats.csv
	date
	-git commit --all --message 'Generated stats.'
	$(MAKE) $(MAKE_OPTIONS) osm-tag-data-gen-stats-overpass-n-days-back DAYS_BACK=2400 DAYS_INCREMENT=30 START_DATE=2015-04-12 >> cron_overpass.2.log 2>&1
	git add export♡*♡stats.csv
	$(MAKE) $(MAKE_OPTIONS) osm-tag-data-gen-stats-overpass-merge
	date
	-git commit --all --message 'Generated stats.'
	$(MAKE) $(MAKE_OPTIONS) osm-tag-data-rm
	-git push

## See real_test.mjs
.PHONY: osm-tag-data-gen-stats
osm-tag-data-gen-stats: real_test.opening_hours.stats.csv osm-tag-data-update-check

.PHONY: osm-tag-data-gen-stats-overpass-merge
osm-tag-data-gen-stats-overpass-merge: scripts/merge_all_stats_into_country.py $(OH_RELATED_TAGS)
	@shopt -s nullglob; \
	expected_sources="$$(grep --count '^ISO3166-2♡DE-' $(STATS_FOR_BOUNDARIES))"; \
	grep -v '^#' $(OH_RELATED_TAGS) | while read key; do \
		files=(export♡$$key♡ISO3166-2♡DE-*♡stats.csv); \
		if [ "$${#files[@]}" -eq "0" ]; then \
			echo "Skipping $$key: no state statistics found." >&2; \
			continue; \
		fi; \
		if [ "$${#files[@]}" -ne "$$expected_sources" ]; then \
			echo "Skipping $$key: found $${#files[@]} of $$expected_sources state statistics." >&2; \
			continue; \
		fi; \
		python3 "$<" --output-file "export♡$$key♡int_name♡Deutschland♡stats.csv" "$${files[@]}"; \
	done

.PHONY: osm-tag-data-gen-stats-overpass-daily
osm-tag-data-gen-stats-overpass-daily: $(STATS_FOR_BOUNDARIES)
	@grep -v '^#' "$<" | while read location; do \
		$(MAKE) $(MAKE_OPTIONS) export♡$$location♡$(shell date '+%F')T00:00:00.json; \
		if [ "$$?" != "0" ]; then exit 1; fi; \
	done

.PHONY: osm-tag-data-gen-stats-overpass-hourly
osm-tag-data-gen-stats-overpass-hourly: $(STATS_FOR_BOUNDARIES)
	@grep -v '^#' "$<" | while read location; do \
		$(MAKE) $(MAKE_OPTIONS) export♡$$location♡$(shell date '+%FT%H'):00:00.json; \
		if [ "$$?" != "0" ]; then exit 1; fi; \
	done

.PHONY: osm-tag-data-gen-stats-overpass-n-days-back
osm-tag-data-gen-stats-overpass-n-days-back: $(STATS_FOR_BOUNDARIES)
	@if [ -z "$(DAYS_BACK)" ]; then \
		echo "The DAYS_BACK parameter is empty!"; \
		exit 1; \
	fi; \
	grep -v '^#' "$<" | while read location; do \
		for day_back in `seq 0 $(DAYS_INCREMENT) $(DAYS_BACK)`; do \
			if [ "$(OVERPASS_QUERY_STOP_AFTER_TIME_HOUR)" == "`date '+%H'`" ]; then \
				echo "Stopping. The time is `date`."; \
				exit; \
			fi; \
			if [ "$$location" == "int_name♡Deutschland" ]; then \
				echo "Making multiple queries to overcome a timeout bug of the overpass API."; \
				$(MAKE) $(MAKE_OPTIONS) "OVERPASS_QUERY_KEY_FILTER_CMD=grep --line-regexp \"opening_hours\"" "REAL_TEST_OPTIONS=$(REAL_TEST_OPTIONS) --no-zero-fill" "export♡$$location♡`date -d \"$(START_DATE) - $$day_back days\" '+%F'`T00:00:00.json"; \
				if [ "$$?" != "0" ]; then exit 1; fi; \
				$(MAKE) $(MAKE_OPTIONS) "OVERPASS_QUERY_KEY_FILTER_CMD=grep --line-regexp --invert-match \"opening_hours\"" "REAL_TEST_OPTIONS=$(REAL_TEST_OPTIONS) --no-zero-fill" "export♡$$location♡`date -d \"$(START_DATE) - $$day_back days\" '+%F'`T00:00:00.json"; \
				if [ "$$?" != "0" ]; then exit 1; fi; \
			else \
				$(MAKE) $(MAKE_OPTIONS) "export♡$$location♡`date -d \"$(START_DATE) - $$day_back days\" '+%F'`T00:00:00.json"; \
			fi; \
			if [ "$$?" != "0" ]; then exit 1; fi; \
		done; \
	done

## To track the OSM activities of Jack Bauer :)
.PHONY: osm-tag-data-gen-stats-overpass-24-hours
osm-tag-data-gen-stats-overpass-24-hours: $(STATS_FOR_BOUNDARIES)
	@grep -v '^#' "$<" | while read location; do \
		for hour in `seq --equal-width 0 $(HOURS_INCREMENT) 23`; do \
		if [ "$(OVERPASS_QUERY_STOP_AFTER_TIME_HOUR)" == "`date '+%H'`" ]; then \
			echo "Stopping. The time is `date`."; \
			exit; \
		fi; \
		$(MAKE) $(MAKE_OPTIONS) "export♡$$location♡`date -d \"$(START_DATE)" '+%F'`T$${hour}:00:00.json"; \
		if [ "$$?" != "0" ]; then exit 1; fi; \
		done; \
	done

.PHONY: osm-tag-data-gen-stats-sort
osm-tag-data-gen-stats-sort:
	@find . -name 'export*stats.csv' | while read file; do \
		sort --numeric-sort "$$file" > "$$file.tmp" && \
		mv "$$file.tmp" "$$file"; \
	done
## }}}

src/locales/word_error_correction.yaml: scripts/gen_word_error_correction.mjs
	@echo "Generating word error correction data..."
	$(NODEJS) scripts/gen_word_error_correction.mjs >/dev/null

src/locale-resolver/layers.json: scripts/gen_locale_resolver_layers.mjs src/locale-resolver/manual-aliases.yaml
	@echo "Generating locale resolver layers..."
	$(NODEJS) scripts/gen_locale_resolver_layers.mjs >/dev/null

README.html:

%.html: %.md
	pandoc --from markdown_github --to html --standalone "$<" --output "$@"
