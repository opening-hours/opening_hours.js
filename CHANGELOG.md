<!--
SPDX-FileCopyrightText: © 2016 Robin Schneider <ypid@riseup.net>

SPDX-License-Identifier: LGPL-3.0-only
-->

# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [3.17.0](https://github.com/opening-hours/opening_hours.js/compare/v3.16.0...v3.17.0) (2026-12-29)

### Features

* **evaluation-tool:** allow multiline opening hours input ([5ad2077](https://github.com/opening-hours/opening_hours.js/commit/5ad2077673235612df69d77ae95a7fa0f4e096d4))
* **holidays:** support weekday-conditional holidays ([e9e26c6](https://github.com/opening-hours/opening_hours.js/commit/e9e26c688f200a3917ce03fa5849dd1217ed6450))
* **regex_search:** add filters and QA integrations ([b6ab567](https://github.com/opening-hours/opening_hours.js/commit/b6ab5679da53f991eb57ef16d3673869340a04da))
* **regex_search:** evaluate matched values with parser ([01f72ae](https://github.com/opening-hours/opening_hours.js/commit/01f72aecaf060b0da6c094d8bd437d05a1aa9633))
* support public holiday offsets up to 7 days ([a1d9efc](https://github.com/opening-hours/opening_hours.js/commit/a1d9efc22bc164bb4f9998e3619a07b13b8ed8a8))

### Bug Fixes

* **holidays:** fall back from empty or invalid state data ([d7fdef2](https://github.com/opening-hours/opening_hours.js/commit/d7fdef2fcfc2e016a355174136e3f2a806a0ddd4))
* **holidays:** improve missing data errors ([98ec544](https://github.com/opening-hours/opening_hours.js/commit/98ec54471ac642a6376da55606162b875cdddd62))
* **i18n:** preserve intentional empty strings ([23d394e](https://github.com/opening-hours/opening_hours.js/commit/23d394ef1fa581aabf9e663d2f7bbdb1cb7a5397))
* **locales:** translate off and closed into Polish ([c8a566b](https://github.com/opening-hours/opening_hours.js/commit/c8a566bf12b859220abbc6d4e05dc1d77f2af199)), references [openstreetmap-polska/openaedmap-frontend#135](https://github.com/opening-hours/opening_hours.js/issues/135)
* **parser:** accept comment range separators ([7552615](https://github.com/opening-hours/opening_hours.js/commit/75526150a676c4bcf563c07e0c13c422c40c0432))
* **parser:** check movable event offsets against event year ([960bd43](https://github.com/opening-hours/opening_hours.js/commit/960bd4361a59a99225e7ba96018565b1cff45b64))
* **parser:** correct February date ranges ([f888792](https://github.com/opening-hours/opening_hours.js/commit/f88879262480c125b2b0462ed89200874d9f2094))
* **parser:** correct movable event offset error position ([cff38c1](https://github.com/opening-hours/opening_hours.js/commit/cff38c167fd02d12d0c966abb91ef932da1557e4))
* **parser:** count ISO weeks by calendar day across DST changes ([ef9c11f](https://github.com/opening-hours/opening_hours.js/commit/ef9c11f05960660501206fe0143d3ec31eb1928c))
* **parser:** count periodic days across DST ([b90f5b1](https://github.com/opening-hours/opening_hours.js/commit/b90f5b1e579227bd314bb31d2a5414735ecfb02e))
* **parser:** handle English ordinal suffixes in month days ([127b08a](https://github.com/opening-hours/opening_hours.js/commit/127b08aef221c57539d9f27f6aba5c6a96dc6c0e))
* **parser:** handle leap days in date ranges ([f77ec27](https://github.com/opening-hours/opening_hours.js/commit/f77ec27eb911e6a2429f77f6c0fcfd7ce58ed75f))
* **parser:** include movable event range end dates ([aab5bd1](https://github.com/opening-hours/opening_hours.js/commit/aab5bd1500dcf190a82501cdc8ce1a3a7b6afe00))
* **parser:** keep times past midnight on the right day across DST ([e691b57](https://github.com/opening-hours/opening_hours.js/commit/e691b57d67f6a20f7e80cabdad18700730f69d5a))
* **parser:** mark whole calculated time in errors ([b27ffad](https://github.com/opening-hours/opening_hours.js/commit/b27ffadf14c6073c566b3c41d6f3ec711750a652))
* **parser:** reject reversed explicit date ranges ([e82d1a2](https://github.com/opening-hours/opening_hours.js/commit/e82d1a2f50f143f72058c04da3896562680fecd6))
* **parser:** respect explicit years for movable events ([3f47690](https://github.com/opening-hours/opening_hours.js/commit/3f47690b547c9980a2e1e0064175d01f9c31ce70))
* **real-test:** harden export handling ([0e70ee4](https://github.com/opening-hours/opening_hours.js/commit/0e70ee4a1722c2725ad380799e1e1db653545620))
* **real-test:** honor verbose and ignore options ([aaea491](https://github.com/opening-hours/opening_hours.js/commit/aaea4913c45a9753bcdf97e0328c02e81de39fd4))
* **real-test:** report package version ([b0a6ce7](https://github.com/opening-hours/opening_hours.js/commit/b0a6ce776fefdc96778f114a1046340fa6c80090))
* **real-test:** resolve related tags from script ([e3b9021](https://github.com/opening-hours/opening_hours.js/commit/e3b90214f31fbef81db9b759ae7bd0d92fa5f411))
* **regex_search:** suggest command for missing default export ([5e9cedc](https://github.com/opening-hours/opening_hours.js/commit/5e9cedc9c3c669c2bb8cb981e9ab84a378310ea1))
* **regex_search:** validate export file and fix default file name ([a574bc8](https://github.com/opening-hours/opening_hours.js/commit/a574bc815728ad4b0d3f6d10125764613e669c21))
* **stats:** repair Overpass statistics workflow ([42fe1d2](https://github.com/opening-hours/opening_hours.js/commit/42fe1d2400c930d9d81f3a7b5b4f1cac75bc66d2))

### Data Updates

* **al:** add public holidays ([566f29d](https://github.com/opening-hours/opening_hours.js/commit/566f29da8afda532819788abb26f6ec20a9946f1))
* **au:** fix Reconciliation Day ([9e039fd](https://github.com/opening-hours/opening_hours.js/commit/9e039fde931a8dc2dac1bc21cffc77bb59397a80))
* **br:** add Näfelser Fahrt ([9b4252f](https://github.com/opening-hours/opening_hours.js/commit/9b4252f268dd9cb90568628277af5aa7d40e7a13))
* **br:** add Revolução Pernambucana ([32f159d](https://github.com/opening-hours/opening_hours.js/commit/32f159dd2634210844a3bb0f52c1d553f749c0b0))
* **ch:** add Bettagsmontag ([deb4bc3](https://github.com/opening-hours/opening_hours.js/commit/deb4bc377b63f1059cdf99cb263a5d431fef3b27))
* **ch:** add Genfer Bettag ([af9d4aa](https://github.com/opening-hours/opening_hours.js/commit/af9d4aa522bc0c85d1c37c6cb82ca3ec7637fc06))
* **ch:** add weekday-specific conditions for Berchtoldstag and Stephanstag ([27420de](https://github.com/opening-hours/opening_hours.js/commit/27420decdcbd66d3f00daa15ba32b77911e9d636))
* **ci:** align with date-holidays ([f3cfea8](https://github.com/opening-hours/opening_hours.js/commit/f3cfea8743683b32c0c96c55cfbfec34d8cf51e3))
* **cn:** align with date-holidays and switch to only_states ([5a14e43](https://github.com/opening-hours/opening_hours.js/commit/5a14e43713cb5f27977f7d957ecd63c1cd3a6192))
* **es:** add islamic holidays ([a1e820a](https://github.com/opening-hours/opening_hours.js/commit/a1e820a85f4fa2b6ed82e50d458ec7e0b30eed1e))
* **fr:** restore New Year's Day as a nationwide public holiday ([f2aa68c](https://github.com/opening-hours/opening_hours.js/commit/f2aa68ca21e96d48193c146740a1214cc7b2b7c3)), closes [#735](https://github.com/opening-hours/opening_hours.js/issues/735)
* **gb:** align with date-holidays and switch to only_states ([a0c0b7b](https://github.com/opening-hours/opening_hours.js/commit/a0c0b7bdb00cb526ea3ee20f6e844de062db243f))
* **is:** add public holidays ([be7d2d8](https://github.com/opening-hours/opening_hours.js/commit/be7d2d8b25aa529333de3f8d2f9c6d33ad6cf0cb))
* **kr:** add public holidays ([5934838](https://github.com/opening-hours/opening_hours.js/commit/59348388a776aa4ad2dab8305dc58e9356749d7f))
* **ma:** add public holidays ([122ac47](https://github.com/opening-hours/opening_hours.js/commit/122ac479753aff5c45bc392a6c00be8bf88b2ee8))
* **me:** add public holidays ([af2459e](https://github.com/opening-hours/opening_hours.js/commit/af2459eb634b61604ed353081ff098a74da95b67))
* **nf:** add King’s Birthday ([600d58d](https://github.com/opening-hours/opening_hours.js/commit/600d58df9940a579735fc962cbf999d4e62d0041))
* **PH:** align with date-holidays ([5ca225b](https://github.com/opening-hours/opening_hours.js/commit/5ca225b560fb23549447c054bdd6d7d911f18157))
* **PH:** remove falsely promoted local holidays ([6229657](https://github.com/opening-hours/opening_hours.js/commit/622965798424260594370eda4eb0d55e57ab0436))
* **pk:** add public holidays ([a1bc35c](https://github.com/opening-hours/opening_hours.js/commit/a1bc35ca6c95c7a434bc7dfeabe0eee657635c6c))
* **ru:** add islamic holidays ([32cad08](https://github.com/opening-hours/opening_hours.js/commit/32cad0883e8a4deccc85177cd4b5f16ecc64a411))
* **sg:** add public holidays ([9a159b1](https://github.com/opening-hours/opening_hours.js/commit/9a159b1d5d21efc4fdd85b883a01a56d9bf7a73f))
* **tr:** add public holidays ([aa71cfe](https://github.com/opening-hours/opening_hours.js/commit/aa71cfe913388cce2ee64a37b1d5e8491f22bee4))
* update date-holidays submodule to latest commit ([406a12a](https://github.com/opening-hours/opening_hours.js/commit/406a12adbc22fbbb175b8de1b3a16a8799392544))
* **us:** add Day after Thanksgiving ([7279cea](https://github.com/opening-hours/opening_hours.js/commit/7279cea6ca525a91e0d94a08741d22740f221b17))
* **us:** add Election Day ([74f04c2](https://github.com/opening-hours/opening_hours.js/commit/74f04c2863addb91cb2e63e4982d52b62aead656))
* **us:** add Family Day/Lincoln’s Day ([b32faf6](https://github.com/opening-hours/opening_hours.js/commit/b32faf618eb6e311e84cc8b5d2dde8eaca712aff))
* **vn:** align with date-holidays ([8515ff4](https://github.com/opening-hours/opening_hours.js/commit/8515ff4b9bd9d42aa67903cfdd384e8aa3dcd658))

### Documentation

* fix links to forge compare URLs in changelog ([62e5a19](https://github.com/opening-hours/opening_hours.js/commit/62e5a1904342e4ca3dd637be236caacd417eb910))
* fix typos in README ([780397c](https://github.com/opening-hours/opening_hours.js/commit/780397ce18d4d0fd2a50d447414c6220a650525f))

### Code Refactoring

* **evaluation-tool:** pass form values to permalink update ([c5c5d71](https://github.com/opening-hours/opening_hours.js/commit/c5c5d71a868baaf515b7b62838706bb7b94fbec4))
* **evaluation-tool:** simplify Evaluate coordinate handling ([c523b9c](https://github.com/opening-hours/opening_hours.js/commit/c523b9ccc2826c5b6c60dbc3e33f9f0f3c64e1b1))
* **evaluation-tool:** use direct DOM lookups ([5cdd1dd](https://github.com/opening-hours/opening_hours.js/commit/5cdd1dda923d66ddb256c8f6719230bf5de78876))
* **holidays:** extract holiday selection ([058f60e](https://github.com/opening-hours/opening_hours.js/commit/058f60e29924ca814b4b3767dbcb77d42b8eb247))
* **holidays:** extract movable events ([5040f7a](https://github.com/opening-hours/opening_hours.js/commit/5040f7a258ac65de063dcef195b631889acc9a57))
* **holidays:** extract school holiday range logic ([cd5505f](https://github.com/opening-hours/opening_hours.js/commit/cd5505fa51ffd4f3c75e45bf5647074ead28fdba))
* **holidays:** extract shift rule handling ([4703beb](https://github.com/opening-hours/opening_hours.js/commit/4703beb3d2d4c3a3ebf1bd802c02d1acc234633b))
* **holidays:** isolate public holiday resolution ([3b8e12c](https://github.com/opening-hours/opening_hours.js/commit/3b8e12c197e684511f19c4290bd25b36db7c02ca))
* **holidays:** isolate public holiday state ([049df80](https://github.com/opening-hours/opening_hours.js/commit/049df804f5cf07446c78ece31ab82e56a3704660))
* **holidays:** isolate school holiday state ([8ed7b1e](https://github.com/opening-hours/opening_hours.js/commit/8ed7b1e12b8e8ce085f531ff49ed04d1cccca660))
* **holidays:** split holiday selection by type ([cbe1d47](https://github.com/opening-hours/opening_hours.js/commit/cbe1d4737a7769061a5d3e6c546b416f48be73a7))
* **i18n:** normalize placeholder names ([2c3636f](https://github.com/opening-hours/opening_hours.js/commit/2c3636f5563e845ccbde80a20bd858a27a073478))
* **locales:** clarify generator flow ([ff43829](https://github.com/opening-hours/opening_hours.js/commit/ff43829574bfad8841da70bd3c708146bbb45586))
* normalize remaining local identifiers ([28efd62](https://github.com/opening-hours/opening_hours.js/commit/28efd6216ce6a890db8d5261eba6e3af8fa6394a))
* **parser:** extract monthday range selector ([21ccb10](https://github.com/opening-hours/opening_hours.js/commit/21ccb106ce071c2958923b7a228947e3f4284f69))
* **parser:** extract movable event selector ([30f0e2c](https://github.com/opening-hours/opening_hours.js/commit/30f0e2cac195b2ee8a1c5d068291e23bf480ca1e))
* **parser:** extract single-month day parser ([4fae6f2](https://github.com/opening-hours/opening_hours.js/commit/4fae6f29086403d2ebc926ebb89db58aaacd4f37))
* **parser:** model time range boundaries ([67ba6d2](https://github.com/opening-hours/opening_hours.js/commit/67ba6d236b53ceb312c0232ac288c9f3d375ad26))
* **parser:** name time range error positions ([129829b](https://github.com/opening-hours/opening_hours.js/commit/129829bc9ba0cca4abf6e17aa456782e02ff5558))
* **parser:** narrow parser helper types ([96fa8c8](https://github.com/opening-hours/opening_hours.js/commit/96fa8c878efe7ac31f3491dd5629f3a4eec28503))
* **parser:** normalize local variable names ([f7347c8](https://github.com/opening-hours/opening_hours.js/commit/f7347c89bc43afd732da2b4579d4bc386b725fd8))
* **parser:** share periodic point-in-time matching ([dfdd438](https://github.com/opening-hours/opening_hours.js/commit/dfdd438927a84c56973bebca2ea997e65717726f))
* **parser:** simplify date range endpoint calculation ([b57cabf](https://github.com/opening-hours/opening_hours.js/commit/b57cabfcff94de8841b110ac668b0e2dc1b27490))
* **parser:** type variable time ranges ([e34e0da](https://github.com/opening-hours/opening_hours.js/commit/e34e0dae67b9a82772cf6d04044c2c0c271399d5))
* **parser:** unify explicit-year termination ([06b8730](https://github.com/opening-hours/opening_hours.js/commit/06b8730a8dd3c4a94e91b2e3c462a8eea52effde))
* **real-test:** remove redundant tag config ([f2b1277](https://github.com/opening-hours/opening_hours.js/commit/f2b1277a3bc054366c8779f01ae8db7e699f2609))
* **real-test:** typecheck export handling ([09beca6](https://github.com/opening-hours/opening_hours.js/commit/09beca68b10d054b952cb72dc5702948186e17a8))
* **regex_search:** extract matching and paginated output ([355a589](https://github.com/opening-hours/opening_hours.js/commit/355a58998517e736c93bc3664870f815a734a091))
* **regex_search:** replace Python implementation ([14f2e72](https://github.com/opening-hours/opening_hours.js/commit/14f2e72b69a2aa01217fa42fe09b2fad6010f8ce))
* **regex_search:** use readline async iterator ([13be5db](https://github.com/opening-hours/opening_hours.js/commit/13be5db0c3b90ce7e9ad8acf3c04e78cd9e4962b))
* **scripts:** replace PH_SH_exporter with check_holidays ([7413e0e](https://github.com/opening-hours/opening_hours.js/commit/7413e0e5d12e48d5f101d396bdb64366abf38c31))
* **site:** bundle site dependencies ([0cced3a](https://github.com/opening-hours/opening_hours.js/commit/0cced3abca51eb5c8042b58eecfb0d95a032c7ac))
* **stats:** replace Python merger with Node ([caa6b6d](https://github.com/opening-hours/opening_hours.js/commit/caa6b6d05d2457f78c850537b800c1a63f8a4b28))
* **stats:** share CSV schema and preserve compatibility ([dbc011c](https://github.com/opening-hours/opening_hours.js/commit/dbc011ce3b1ddc0c89368a877a3a0cc2db9d051b))
* **types:** correct parser and public API JSDoc ([acb4ed1](https://github.com/opening-hours/opening_hours.js/commit/acb4ed12aae81e719d841a250dc5cd91a138cb52))
* **types:** resolve remaining typecheck errors ([66bdc1b](https://github.com/opening-hours/opening_hours.js/commit/66bdc1b7904f668dd74c72f0faf97a5309ddc65c))
* **types:** type holiday selector definitions ([a191333](https://github.com/opening-hours/opening_hours.js/commit/a19133359a0ae601c46ab7f6236ff1c44857a28e))
* **types:** type monthday range parsing ([8b67f2c](https://github.com/opening-hours/opening_hours.js/commit/8b67f2c19270dafd1aed3e08a3c2a64142916808))
* **types:** type prettify helpers ([9a1386d](https://github.com/opening-hours/opening_hours.js/commit/9a1386dccb6fd4ba5ea1d1cc43fc3c02aba98057))
* **types:** type prettify translate callback ([1d53991](https://github.com/opening-hours/opening_hours.js/commit/1d53991a7868c3c2e0c854e326787b104716b31d))
* **types:** validate movable event lookup ([f3054fb](https://github.com/opening-hours/opening_hours.js/commit/f3054fb756ea606cd743a0f33b431ad9d46bf93d))

## [3.16.0](https://github.com/opening-hours/opening_hours.js/compare/v3.15.0...v3.16.0) (2026-11-16)

### Features

* **holidays:** add Nominatim cache coverage check 5658836
* **regex_search:** report fallback input file 6bcd3a2
* **regex_search:** report missing input file 533b50f

### Bug Fixes

* avoid regex backtracking on whitespace 3bc1c27
* **build:** regenerate CLDR layers consistently e3b7d40
* **evaluation-tool:** increase Nominatim reverse geocode zoom to resolve sub-state regions c7ba3b9
* **generator:** add missing type annotations 95ebfa5
* **holidays:** type Nominatim cache checker 61e7a81
* **holidays:** type regional PH and SH definitions d974a66
* **interactive-testing:** add missing type annotations 9b8860a
* **isEqualTo:** compare schedules chronologically 2ca8a6d
* **locale-resolver:** add Polish sb alias, reject unresolved ambiguity 09c6aab
* **npm:** list types condition first in package exports 0968328
* **parser:** enforce open-end word boundaries 5759c78
* **parser:** handle a.m/p.m without trailing dots 89585c9
* **parser:** match colon separators by type 9db1293
* **parser:** support open-ended monthday ranges 38fe784
* **real-test:** add 'p' option to boolean flags in CLI 11574b3
* **real-test:** process all non-ignored values 224e794
* **real-test:** sample exactly one week 0015aca
* **real-test:** use styleText for tag output 6e7de95
* **regex_search:** add missing type annotations ff60673
* **regex_search:** correct condition to check for matched results e0e05cf
* **regex_search:** report read errors on stderr and exit with failure ae909bc
* **regex_search:** show prompt only after the print question is answered 3e8087e
* **regex_search:** use styleText for console output formatting a955127
* **resolver:** add missing type annotations 776e9ca
* **school-holidays:** validate and type input data c688c01
* **scripts:** avoid mutating dates in PH_SH_exporter 45b0558
* **scripts:** reject invalid Nominatim data ea70552
* **scripts:** separate all-location exports 7d428f7
* **spellcheck:** enhance input fields with spellcheck 87f61b2
* **taginfo:** add missing type annotations 5535d8e
* **taginfo:** clarify download status output 3423719
* **taginfo:** correct typo in log message fe9ce3b
* **taginfo:** guard missing timestamp 065725b
* **taginfo:** handle request errors 7f7e291
* **taginfo:** show help without a key file eecadde
* **taginfo:** type download script responses 46f8465
* **taginfo:** wait for dump file to finish 0d35dfd
* **types:** correct nominatim_object lat, lon and address types ad9234e
* **types:** narrow continue_at reassignment type c557377
* **types:** type getStatePair rules parameter 3678131
* **types:** type locale resolver boundary bd3fd5b
* **types:** type rule parameter in parser helpers 6dfbfc9
* **types:** type token map prefixes 9eb0675

### Data Updates

* **holidays:** refresh Nominatim cache fixtures 5da7a01
* **PH:** add date-holidays for comparison c337aea
* **PH:** align with date-holidays 32d46ce
* **PH:** align with date-holidays a00607b
* **PH:** align with date-holidays 2c60708
* **PH:** align with date-holidays 6a265ff

### Documentation

* add missing newline to between changelog release entry c17c0b9
* clarify 24/7 time selector comment in parseGroup 9bfeaea
* **cli:** clarify region option description 9acb904
* fix typos b6934cc
* **parser:** document phrase correction result 56e1496

### Code Refactoring

* classify week token in parseWeekRange 13a9e6f
* **cli:** modernize yargs parsing ac302dc
* **generator:** process locales directly 9590e1d
* **holiday-exporter:** convert script to ESM a62470e
* **holidays:** load generated data via URL 5e2c742
* **holidays:** mark generated data as ESM 6cf74f2
* **holidays:** rename and clarify generator 66f5eda
* **holidays:** resolve cache paths via URL bda0197
* **holidays:** trim history to five years c6b47cd
* **i18n:** simplify translation lookup and add yaml types be8a561
* improve variable names c986a1e
* **interactive-testing:** convert script to ESM 19b03a0
* **interactive-testing:** simplify server setup e5ca183
* **locales:** expand regex into literals 9cfec7f
* **locales:** separate correction validation 2f922e3
* **locales:** simplify ambiguity detection 442134f
* **locales:** split literal and regex rules c886eac
* **nominatim-cache:** convert generator to ESM 7d0c7b3
* **parser:** check comma by token type in parseGroup 3bab2b6
* **parser:** extract osm tag defaults module 3e74913
* **parser:** normalize monthday token typing 264fbef
* **parser:** simplify optional config readers a522307
* **parser:** type parser tokens in prettify helpers 937dab1
* **parser:** use every for selector check 96a84a1
* **parser:** validate config values e1326b4
* **parser:** validate numeric token access fe6f2a6
* **real-test:** migrate script to ESM 302d1a2
* **regex_search:** convert script to ESM aa5bd76
* **regex_search:** improve identifier names d26c812
* **regex_search:** use Match objects instead of tuples 3c022c2
* rename parseGroup params to avoid shadowing 9831044
* replace substr with slice 17cbcfd
* **scripts:** port Nominatim cache generator to Node.js 8c77960
* **scripts:** typecheck PH_SH_exporter 0c4eb67
* **scripts:** use node:fs globSync instead of glob fd863b2
* **scripts:** use padStart in PH_SH_exporter 8f881f6
* **taginfo:** convert checker to ESM d123890
* **taginfo:** convert generator to ESM 722ba52
* **taginfo:** drop unused 412 handling 064c047
* **taginfo:** set exit code without forcing exit 9001f75
* **taginfo:** use fetch in download script c05e0dd
* **test:** convert test runner to ESM 24c294b
* **tokenize:** extract range token recognition b1fa777
* **tokenize:** extract tokenizer module 34c1c84
* **tokenize:** extract Unicode digit normalization eafc88d
* **tokenize:** hoist phrase corrections c4c064c
* **tokenize:** hoist single-letter guard 1f9f00a
* **tokenize:** hoist static regexes 1157dff
* **types:** annotate internal parser rule structures ec2cac5
* **types:** clarify parser warning types ff58637
* **types:** define selector result tuples 346d14c
* **types:** share region layer contract 37ca7c2
* **types:** simplify parseGroup and type prettifyValue 2821e2b
* **types:** use public nominatim_object type in JSDoc b5605f6
* use camelCase for local variables in parseGroup 36081ba
* use includes for membership checks f80d2da

## [3.15.0](https://github.com/opening-hours/opening_hours.js/compare/v3.14.0...v3.15.0) (2026-09-21)

### Features

* **evaluation-tool:** add automatic theme selection dd770c9
* **evaluation-tool:** structure warning output 43f543c
* **holidays:** add first June Friday 6e247e0
* **holidays:** add last November Wednesday 1c3a354
* **holidays:** add Monday before June 20 a7952ac
* **holidays:** add state code to merged subdivision entries 81d9b53
* **holidays:** resolve regions from ISO3166-2 codes 36888a7
* **holidays:** support even and odd years 6385667
* **holidays:** support year-specific holidays 575ed2c
* **i18n:** add Indonesian localization d4b82cb
* **i18n:** add missing translations b9f342c
* locale-aware day/month order in prettifyValue output 55ac3ef, closes #587
* **parser:** warn on past date ranges a58998e
* **parser:** warn on past explicit dates faec851
* **public-holiday:** add date-specific holiday context a2d1529

### Bug Fixes

* add calendar gregory and remove comma in weekday-month separator 7c5b313
* define correct style for all dark mode situations 49ed6a2
* **docs:** link to latest hosted version 499a4a8
* **evaluation-tool:** reduce unnecessary theme transitions 14ddaa6
* **evaluation-tool:** support native theme color schemes 84be92c
* **holidays:** resolve regions from Nominatim ISO codes c6fe2e2
* **i18n:** add missing range translations 7828d3d
* locale-aware weekday position and separator before date 6ad5e07
* **locale-resolver:** add Polish pn alias 2e67cc8
* **locale-resolver:** add types to resolver scripts add15c1
* **locale-resolver:** preserve layer generation date 95a1c9c
* **locale:** force Gregorian date formatting a8d354d
* **locale:** include CLDR short forms b40f264
* **parser:** detect full-year range as week-stable 665f738
* **parser:** handle long correction phrases first c6033b6
* **parser:** handle numeric day offsets without special cases ad744d9
* **parser:** include constrained weekday end dates a58fde6, references #632
* **parser:** resolve "Sur rendez-vous" without quotes 6de28de
* **parser:** warn about ambiguous single-digit hours 62e9754
* **site:** go up one more dir so that we hit the HTTP root of the map 4ed3460
* strip commas from weekday-date separator to produce valid OH syntax 91be16f
* target all anchors for nice colors in dark mode 74dff5f, closes #626
* **types:** type taginfo page parameter 7c47a0a
* **types:** type translation key extraction d6927c0
* **types:** type translation key parameters 9defb6e
* **variable-times:** resolve variable-time selectors across time zones 8687143

### Data Updates

* add missing state codes a26bd37
* add/update year-specific holidays for ar, de, and nz 98cab1b
* **br:** add Brazilian election days 83966e2
* **br:** align with date-holidays 7d6b19a
* **ca:** align with wikipedia and date-holidays 33a25a5
* **ca:** sort 689c629
* **ch:** align with date-holidays 0cc810b
* **ch:** rename Sankt Gallen to St. Gallen ba6d418
* **ch:** sort nationwide holidays before regional ones c6d255e
* **cz:** align name date-holidays 9aacdcf
* **de:** align with date-holidays 7fc89fa
* **de:** sort nationwide holidays before regional ones 9be2f9f
* **es:** align with date-holidays 9d63d24
* **es:** sort nationwide holidays before regional ones f071152
* **fr:** add _state_code and _nominatim_url for French overseas regions c9ac2e5
* **fr:** update holidays and add French territory locations b6ee16c
* **gg:** add holiday data for Guernsey bd21fa1
* **gi:** add holiday data for Gibraltar e17399b
* **holidays:** update generated holiday file e83c697
* **holidays:** update generated holiday file aef46bd
* **ie:** align holidays with official source 649aadf
* **im:** add holiday data for Isle of Man c167c80
* **it:** add Italian 4 October holiday a738c42
* **je:** add substitute rules 72d301c
* **je:** remove invalid Jersey state wrapper fede4f5
* **je:** update generated holiday file 0f5f9f9
* **je:** update substitute rule for New Year’s Day holiday 3dd7014
* **jp:** add substitute rules for equinox holidays 5cbfe32
* **jp:** add substitute rules for public holidays 0d714f3
* **nf:** add holiday data for Norfolk Island a93e555
* **nl:** add shift rule for Koningsdag dfd46c8
* **pm:** add holiday data for French Polynesia be64fde
* **ro:** align with wikipedia and date-holidays df11304
* **ru:** add substitute rule for International Women's Day holiday 02ee2fd
* **si:** add second novo leto holiday 8e378a0
* **sj:** add holiday data for Svalbard and Jan Mayen 3621e06
* **sk:** update source/attribution links and remove Easter Sunday de2c543
* **sm:** align with date-holidays ebc33e2
* **ua:** align with date-holidays 58bde05
* **us:** align with date-holidays cc0502c
* **us:** update nominatim URLs 3f1ac27

### Documentation

* fix JSDoc lint issues 88b8d13

### Code Refactoring

* decouple iterator from state lookup be5e34d
* **evaluation-tool:** restructure result layout 9991542, references #610
* **evaluation-tool:** use DOM API for evaluation output 97fdc62
* **holidays:** import generated data directly d804abd
* **holidays:** type generated data 99b2000
* **holidays:** type holiday definitions 258d6d8
* **i18n:** restructure translation checker 5e92274
* **iterator:** remove redundant date state 9690d53
* **iterator:** replace anonymous iterator constructor c57b025
* **locale-resolver:** move layer generator to scripts 1a8b825
* **locale-resolver:** use clearer variable names 0211c02
* **parser:** remove var token workaround 5e3730d
* **parser:** simplify constrained weekday date calculation f783a81
* **parser:** tighten token rule typing 33e24a8
* **prettify:** extract helpers, dedupe matchTokens e807995
* **prettify:** simplify locale-aware date formatting 35daead
* simplify token handling in rule processing 2ac6ddc
* **site:** resolve i18next via import map 39d8b58
* switch to standard jsdoc syntax 3502bce
* type token rules safely d1b6d6f

## [3.14.0](https://github.com/opening-hours/opening_hours.js/compare/v3.13.0...v3.14.0) (2026-07-15)


### Features

* add getStructuredWarnings() ([15594f7](https://github.com/opening-hours/opening_hours.js/commit/15594f71880242cc23ce4b6eb10851c39e181bf4)), closes [#583](https://github.com/opening-hours/opening_hours.js/issues/583)
* **holidays:** support substitute_rule for additive substitutes ([8ea7edc](https://github.com/opening-hours/opening_hours.js/commit/8ea7edc2b6dcbac0be785a9e0a4aee1ef796c00f))
* **i18n:** enable French (fr) locale for getComment() and warnings ([fa29a40](https://github.com/opening-hours/opening_hours.js/commit/fa29a40f4db4ba9e128e95eb08d347279f9d083d))
* resolve weekday/month names by locale and location ([ebefb0d](https://github.com/opening-hours/opening_hours.js/commit/ebefb0d8b3e82be51a963e2990d0230608e47f62))
* support substitute_name for substitute rule holidays ([4945ce2](https://github.com/opening-hours/opening_hours.js/commit/4945ce2f92dccfe506cf0414d90b8a351462c792))
* warn on ambiguous single-digit end hours ([9e6eb58](https://github.com/opening-hours/opening_hours.js/commit/9e6eb582a55f1e60399a88990fae7fe79d46b3f2))


### Bug Fixes

* **i18n:** accept underscore in locale separator ([8535fce](https://github.com/opening-hours/opening_hours.js/commit/8535fce95d05ff4519f40a31f65ce17277c52424)), closes [#480](https://github.com/opening-hours/opening_hours.js/issues/480)
* **parser:** reject ambiguous season words ([964d173](https://github.com/opening-hours/opening_hours.js/commit/964d173f255d172574f616392dfd51d4279907ce))
* **parser:** reject mixed monthday/week comma rules ([6756dce](https://github.com/opening-hours/opening_hours.js/commit/6756dcee3cfa514963e07043bb14840c34aa8c3f))
* **prettify:** keep bare-hour ranges semantically stable ([068e860](https://github.com/opening-hours/opening_hours.js/commit/068e86086bacb5def5c782fd7dea14bd2e90fd39))
* **prettify:** keep comment-state prettify order ([cf393ea](https://github.com/opening-hours/opening_hours.js/commit/cf393eab386062e2a9e2f3d707a5ce990a1792a6))
* **prettify:** keep comment-state prettify order stable ([4daa35a](https://github.com/opening-hours/opening_hours.js/commit/4daa35a0439831b74425fc7971a5e79e66fe71e1))
* **prettify:** keep prettify order for additional off rules ([ecb464d](https://github.com/opening-hours/opening_hours.js/commit/ecb464d2b57b9514c1e9c7fec15f4f38925a19a6))
* **prettify:** translate grouped PH/SH tokens ([b594110](https://github.com/opening-hours/opening_hours.js/commit/b594110254760d17fa59b2d6127169d86a50b9f1))


### Data Updates

* **ar:** add missing shift_rule ([02045d4](https://github.com/opening-hours/opening_hours.js/commit/02045d4ecd030e57b73a6886b6f6f8b57e3c96c1))
* **au:** add missing shift_rule + format ([07b36c8](https://github.com/opening-hours/opening_hours.js/commit/07b36c84b38a9c8ccbd97c72e28f9a24aa85e340))
* **au:** apply substitute_rule for AU national PH ([8b28469](https://github.com/opening-hours/opening_hours.js/commit/8b2846949ed8f52f0cf45e3abe2d211910fb64db))
* **br:** add state codes and nominatim URLs for Brazilian states ([75a743c](https://github.com/opening-hours/opening_hours.js/commit/75a743c2e4a53b2aea79709c5a29295d0723384c))
* **by:** add missing holiday 'Радунiца' ([2164fbf](https://github.com/opening-hours/opening_hours.js/commit/2164fbf4a7c5947fd5690a3e60c48441765fc63b))
* **ch:** move _state_code before _nominatim_url for constancy ([42bb79a](https://github.com/opening-hours/opening_hours.js/commit/42bb79afb9f7a956837f36232f176e8409442151))
* **gb:** add substitute rules and names for GB public holidays ([09fd81f](https://github.com/opening-hours/opening_hours.js/commit/09fd81f249d912476d9b50dab1566df0457bb89a))
* **gb:** fix Summer bank holiday variable date to first August Monday for Scotland ([40501ff](https://github.com/opening-hours/opening_hours.js/commit/40501ff1ddeb116943c9348b6bad1408cf4d0c20))
* **gr:** add Whit Monday and tidy up Greek holidays ([c38aeb1](https://github.com/opening-hours/opening_hours.js/commit/c38aeb12da7ef5478757dc559bb8ff0ad15d143f))
* **hr:** align holiday names with legal wording ([63c7203](https://github.com/opening-hours/opening_hours.js/commit/63c72033d802a1ce1b01cab2f3b2f03fdcf2c937))
* **locales:** add complete French (fr) translation ([2b0ce34](https://github.com/opening-hours/opening_hours.js/commit/2b0ce34b12596cbd5f8d180ba8310d204167b7a7))
* **lv:** add substitute rules for public holidays ([dd015c9](https://github.com/opening-hours/opening_hours.js/commit/dd015c91fe138e3e6410852d60260dea4a424170))
* **mc:** add substitute rules for public holidays ([3f8ec61](https://github.com/opening-hours/opening_hours.js/commit/3f8ec61dd276e93555908af8111236d27a3a6893))
* **na:** add substitute rules and names for NA public holidays ([67344da](https://github.com/opening-hours/opening_hours.js/commit/67344dab9bd1e058dd3973ed4c03672e05a0d34e))
* **nz:** add substitute rules for public holidays ([12492fd](https://github.com/opening-hours/opening_hours.js/commit/12492fdcb5ac1ce727fe3ce47b350d9845e30e42))
* **rs:** add shift rules for public holidays and second 'Дан државности Србије' ([20ef8fc](https://github.com/opening-hours/opening_hours.js/commit/20ef8fcbbc2ac81ff37e220a8231f160ab5de832))
* update generated holidays file ([b24807c](https://github.com/opening-hours/opening_hours.js/commit/b24807ca4ea62e41f5e6eb9498d8541d8006e257))
* update openholidaysapi to latest commit ([8f2934f](https://github.com/opening-hours/opening_hours.js/commit/8f2934fe77b62356819c90b90460ca53e05f9492))
* **za:** add substitute rules and names for ZA public holidays ([0ade21f](https://github.com/opening-hours/opening_hours.js/commit/0ade21f8ccd1efd4cbd34beedc0df0f9df3cb994))


### Documentation

* **holidays:** document substitute_rule ([6e4a06a](https://github.com/opening-hours/opening_hours.js/commit/6e4a06a2723e2dbe9e63e4db9643dc47a88a12c1))
* **locales:** update i18n file references ([93092f4](https://github.com/opening-hours/opening_hours.js/commit/93092f4caed063a33387da5f244c12e861e795bf))


### Code Refactoring

* **i18n:** flatten translation namespace ([a5f9227](https://github.com/opening-hours/opening_hours.js/commit/a5f9227f55727a3c9bc39c5e0a6e21da2978b060))
* **i18n:** merge lang into translations ([e59aace](https://github.com/opening-hours/opening_hours.js/commit/e59aacead189a6b6cc70bf3509f126ceebf37d84))
* **i18n:** simplify translations ([ac00b52](https://github.com/opening-hours/opening_hours.js/commit/ac00b523103d803f07c21468fe7a4c1779682fa6))
* **locales:** switch generator from Intl to CLDR ([37a0527](https://github.com/opening-hours/opening_hours.js/commit/37a0527efdbb73d60011e97d852a0a9519d31860))
* update suncalc to v2 ([234c44b](https://github.com/opening-hours/opening_hours.js/commit/234c44bc71dd4a467f970e9231ab25c9706840be))

## [3.13.0](https://github.com/opening-hours/opening_hours.js/compare/v3.12.0...v3.13.0) (2026-06-06)


### Features

* add *:conditional to osm_tag_defaults, suppress PH warning ([5196db1](https://github.com/opening-hours/opening_hours.js/commit/5196db1a9a25e39989b97fd662e3b306630f4a2f)), closes [#480](https://github.com/opening-hours/opening_hours.js/issues/480)
* **holidays:** support shift_rule for transferable public holidays ([73287f4](https://github.com/opening-hours/opening_hours.js/commit/73287f4f13d0b1df963b0daaef86d671c1e691e6)), closes [#455](https://github.com/opening-hours/opening_hours.js/issues/455)


### Bug Fixes

* **api:** ignore comment-only next-change boundaries ([5a9565b](https://github.com/opening-hours/opening_hours.js/commit/5a9565ba55a919a06b20015028e150d5d72156c0)), closes [#489](https://github.com/opening-hours/opening_hours.js/issues/489) [#523](https://github.com/opening-hours/opening_hours.js/issues/523)
* complete hyphen correction for U+2010–U+2012 ([00c2ee4](https://github.com/opening-hours/opening_hours.js/commit/00c2ee420646dd67a5f5e5c113a10b55bb152fdd))
* don't crash in formatWarnErrorMessage with Additional Rules ([658b230](https://github.com/opening-hours/opening_hours.js/commit/658b2303f4f3b9da595d1c0ac1c5aca26a835181))
* **evaluation-tool:** align table bars with labels on DST transition days ([765cfae](https://github.com/opening-hours/opening_hours.js/commit/765cfae3dc6ccf6de39532db980d71ae5ff8b49f)), closes [#575](https://github.com/opening-hours/opening_hours.js/issues/575)
* **evaluation-tool:** correct ISO week labels at year boundary ([db49bc7](https://github.com/opening-hours/opening_hours.js/commit/db49bc744c02108c0633a903f359333c25871c17)), closes [#567](https://github.com/opening-hours/opening_hours.js/issues/567)
* **evaluation-tool:** update i18next import path for v24+ ([a9d20ee](https://github.com/opening-hours/opening_hours.js/commit/a9d20ee1a1452b6d4d8b14b20e519788bdd4ef5f))
* interpret other non-standard hyphens as hyphen for ranges ([9829b16](https://github.com/opening-hours/opening_hours.js/commit/9829b16b22b956eacbca473ec9761633dc74c2bb))
* **parser:** don't match when nth weekday overflows to next month ([36d5404](https://github.com/opening-hours/opening_hours.js/commit/36d5404f7df796ec98929f8b39a42f2ed8ecb149)), closes [#444](https://github.com/opening-hours/opening_hours.js/issues/444)
* prevent TypeError in getWarnings() for unknown tag_key ([f38bdbf](https://github.com/opening-hours/opening_hours.js/commit/f38bdbfd3beef37d0f7eec9d2fc8505bff3b9766))


### Data Updates

* add holiday data for multiple countries ([f9674a9](https://github.com/opening-hours/opening_hours.js/commit/f9674a98c540f37bbcf8b1dd5fea95e4eeac53e5))
* add nominatim URLs for ca, nl, si, and ua ([a1d1bc0](https://github.com/opening-hours/opening_hours.js/commit/a1d1bc007e6973db23a1134a6b8e9b808a858989))
* **ar:** align with official and date-holidays data ([617d403](https://github.com/opening-hours/opening_hours.js/commit/617d403ded1505cf84f04e8f2ef941e4ea9c3dfd))
* **ar:** apply shift_rule for Ley 27.399 transferable holidays ([6206845](https://github.com/opening-hours/opening_hours.js/commit/6206845260ffd1f20c222923644f39db1ae4829d))
* **at:** update name ([c24b305](https://github.com/opening-hours/opening_hours.js/commit/c24b305b4cba7e4cf5bd1b0280380e74c66d1199))
* **au:** align with official and date-holidays data ([e48d3e2](https://github.com/opening-hours/opening_hours.js/commit/e48d3e28291c655803b6ffeba8af0b34c07b86c2))
* **au:** update name ([c638f67](https://github.com/opening-hours/opening_hours.js/commit/c638f6706275a41b5291d7fd4410243bb739b567))
* **be:** align names with official NL/FR terminology ([c63e05d](https://github.com/opening-hours/opening_hours.js/commit/c63e05d430ae36a1897190702503d831ee825002))
* **cz:** update name and remove old URL ([fabf1d3](https://github.com/opening-hours/opening_hours.js/commit/fabf1d319ce8429db7bbf8013936ca8057517cc6))
* **de:** update name ([576f8bc](https://github.com/opening-hours/opening_hours.js/commit/576f8bc02b01e87611c2b0bba3b130a83542850b))
* **dk:** update names and remove Store Bededag ([ff49f41](https://github.com/opening-hours/opening_hours.js/commit/ff49f4193adc367bab94731bc7abd84647c94c8a))
* **gr:** update names ([1bc8704](https://github.com/opening-hours/opening_hours.js/commit/1bc8704494ca7f29aaa15bee5c2d66113c230cee))
* **hr:** update names and add two holidays ([66440ae](https://github.com/opening-hours/opening_hours.js/commit/66440ae6fa59605e6a7b7db32bb4af493f0b8fda))
* **ie:** update names ([5b48c10](https://github.com/opening-hours/opening_hours.js/commit/5b48c1032580277fefcf991f1cee35ff3eeec21e))
* **je:** add Jersey PH baseline ([2e9cc57](https://github.com/opening-hours/opening_hours.js/commit/2e9cc57bc39972d8ae89609a218188d0e99e3f32))
* **je:** refresh Jersey generated data ([75e6c7a](https://github.com/opening-hours/opening_hours.js/commit/75e6c7a57ac2c7d00309c38370f9f58ef190da8b))
* **jp:** fix Sports Day to 2nd Monday of October ([6967cf4](https://github.com/opening-hours/opening_hours.js/commit/6967cf4bd17c8a2229bc4880866a3b18c817289f))
* **locales:** regenerate word error correction data with Node 26 ([e993e77](https://github.com/opening-hours/opening_hours.js/commit/e993e77fbca89c7696ee131e1738c4aa376eac1a))
* **na:** correct spelling of 'Workers’ Day' ([4f75770](https://github.com/opening-hours/opening_hours.js/commit/4f75770e37343729a9e2d26bf542b7bec5cab648))
* **no:** fix holiday names per Helligdagsfredloven ([e8954e8](https://github.com/opening-hours/opening_hours.js/commit/e8954e807f6176e7af45183c5357736053d346cb))
* **nz:** update name ([1e4a25e](https://github.com/opening-hours/opening_hours.js/commit/1e4a25e95234e7fbe4a9b2e3c9ee405fb97c0766))
* **pl:** fix holiday names per ustawa o dniach wolnych od pracy ([5b8eb24](https://github.com/opening-hours/opening_hours.js/commit/5b8eb241afb0abd206ab5b4837dd393e63184597))
* **ro:** add missing holidays and standardize per Wikipedia ([3d32cfc](https://github.com/opening-hours/opening_hours.js/commit/3d32cfc44fe8011ed380aff37cfcb64e3ca29751))
* **sk:** remove holidays no longer non-working days ([346e739](https://github.com/opening-hours/opening_hours.js/commit/346e73934903548209e5508bed5ae93d16c26267))
* **ua:** update holidays per current law ([e3f6793](https://github.com/opening-hours/opening_hours.js/commit/e3f679304f89e4e1e7d608fb63f3ba15440b15a3))
* update generated file ([0cad542](https://github.com/opening-hours/opening_hours.js/commit/0cad5422a8546f412813767ce0cfc591240216e0))


### Documentation

* add Rust implementation link to README ([fbe7c8f](https://github.com/opening-hours/opening_hours.js/commit/fbe7c8f83717c42750784dffe244b55d26541bca))
* fix and optimize links ([f0a045d](https://github.com/opening-hours/opening_hours.js/commit/f0a045d8be435728e2c7c9b1ce850830adc3e29f))
* **holidays:** document shift_rule ([4db9c13](https://github.com/opening-hours/opening_hours.js/commit/4db9c1383d91dbcd0fefada21dc3fa67b7981f78))


### Code Refactoring

* **evaluation-tool:** simplify theme toggle button initialization ([b194abc](https://github.com/opening-hours/opening_hours.js/commit/b194abc787bdab69308f6ab630d6be9378a38928))
* **evaluation-tool:** use toLocaleString in formatHM ([3777fdf](https://github.com/opening-hours/opening_hours.js/commit/3777fdfe26eafe5fbaeed8afb67c685faeae332e))
* remove unnecessary initializations for variables ([312e545](https://github.com/opening-hours/opening_hours.js/commit/312e5451f76d83ab872c21d7a6eb80c3a5b69ca4))
* remove unused getReadableState function from OpeningHoursTable ([9a923d3](https://github.com/opening-hours/opening_hours.js/commit/9a923d3bcbaf5021df9072298ee485ed2b31209a))

## [3.12.0](https://github.com/opening-hours/opening_hours.js/compare/v3.11.0...v3.12.0) (2026-03-21)


### Features

* add error tolerance tests for languages with Unicode characters and ambiguous words ([3f9fe33](https://github.com/opening-hours/opening_hours.js/commit/3f9fe33ba5a613959b13b34942434f27a93cd0b3))
* also use short names for weeks and months ([44d059a](https://github.com/opening-hours/opening_hours.js/commit/44d059a9bf7d9d69a66c6c64a398fc4e400c12c7))
* expand locale pattern discovery to 3-letter codes ([032c18a](https://github.com/opening-hours/opening_hours.js/commit/032c18a779dc7a06254409413bd74dde2edbec78))
* implement dynamic word error correction generator with zero dependencies ([361ca2d](https://github.com/opening-hours/opening_hours.js/commit/361ca2d4e5a5ccb408be32d7168bc832cb5ab891))


### Documentation

* rename develop branch to main (overwrites main) ([5cde3f5](https://github.com/opening-hours/opening_hours.js/commit/5cde3f57cc18898ef0ad995fcd4126d709c1b86a)), closes [#554](https://github.com/opening-hours/opening_hours.js/issues/554)
* update localization documentation to include word error correction system details ([957cc5c](https://github.com/opening-hours/opening_hours.js/commit/957cc5cbc2bd5ea0d6d50189fc6ccf81cd426f60))


### Code Refactoring

* adapt yargs calls to v18 API ([f0ea1c7](https://github.com/opening-hours/opening_hours.js/commit/f0ea1c7b70ab1b2114a6fd255b91e1db3ac4b352))
* remove non-functional concept script `scripts/gen_word_error_correction.js`` ([c22fff9](https://github.com/opening-hours/opening_hours.js/commit/c22fff9bac62a540e7953304fed26c68be41bd0b))
* remove redundant entries from manual word corrections ([b5fc898](https://github.com/opening-hours/opening_hours.js/commit/b5fc8986ccf725d0a1610690dc0112d7cb7cff37))
* replace String.prototype patching with c namespace for style helpers ([8e384bd](https://github.com/opening-hours/opening_hours.js/commit/8e384bd969072773a46b723dd4a88934fe40b420))

## [3.11.0](https://github.com/opening-hours/opening_hours.js/compare/v3.10.0...v3.11.0) (2026-01-25)


### Features

* add helpful error message for invalid variable time offset syntax ([c817897](https://github.com/opening-hours/opening_hours.js/commit/c8178976b7e5868f3b02e309f3af57af3735ba1c))
* **evaluation-tool:** improve diff comparison UX and dark mode ([b63ca2d](https://github.com/opening-hours/opening_hours.js/commit/b63ca2d51e7c818dacfcd9c15ff6d602efa7f347))
* **evaluation-tool:** improve language selection UX ([d2e8dec](https://github.com/opening-hours/opening_hours.js/commit/d2e8dec6a1153253e330663b8daac8dae52f4722))
* **evaluation-tool:** modernize UI with dark mode and responsive design ([f706813](https://github.com/opening-hours/opening_hours.js/commit/f7068138da13e7a51a63fb710241914b9411b6bb))
* **evaluation-tool:** redesign status display with timeline and improved table ([5d060a8](https://github.com/opening-hours/opening_hours.js/commit/5d060a8d7831d2122d02c098dc6f5a4bc71ea28f))
* **holidays:** migrate school holidays to OpenHolidays data ([b9b48f0](https://github.com/opening-hours/opening_hours.js/commit/b9b48f01eddbec261ccdb4d2de9f2319129e965c))


### Bug Fixes

* add missing else in formatWarnErrorMessage function ([4c41166](https://github.com/opening-hours/opening_hours.js/commit/4c41166f3e3dbcf80fa95722d5b6ad330f19594e))
* **evaluation-tool:** fix specification links in value_explanation ([6807459](https://github.com/opening-hours/opening_hours.js/commit/680745923629cfa15a8051d9e045d95141910b86)), closes [#546](https://github.com/opening-hours/opening_hours.js/issues/546)
* remove redundant console logs from formatWarnErrorMessage function ([78d6395](https://github.com/opening-hours/opening_hours.js/commit/78d63952fc62bd581aaae31a2c0a1204015d5e09))
* **scripts:** handle empty/invalid JSON files in real_test.js ([bab7f5a](https://github.com/opening-hours/opening_hours.js/commit/bab7f5a093eedff14a1ec5e88fd2a7117916564e))
* **tooling:** fix taginfo downloads with pagination support ([7b5d777](https://github.com/opening-hours/opening_hours.js/commit/7b5d777d75be33d5d5f14b186602428e70bbfe05))


### Data Updates

* **fr:** add 2026-2027 school holidays and fix 2024 dates ([383525e](https://github.com/opening-hours/opening_hours.js/commit/383525eac0a45dbc23e5fd484f6b2c44566ededb))
* update Argentina 2026 public holidays ([73eb195](https://github.com/opening-hours/opening_hours.js/commit/73eb195d2b59b6b2d1727da694de31539e5a6b0e))


### Documentation

* `build` is not a valid commit scope to avoid `build(build)` ([f26b82b](https://github.com/opening-hours/opening_hours.js/commit/f26b82b6ef82d75a171f1c5f63fcc9fe9421e3a2))
* add `evaluation-tool` as common git commit scope ([93a13d7](https://github.com/opening-hours/opening_hours.js/commit/93a13d72eb19461bed053e2b93c57d71a51e53ae))
* do not overuse the term "main" to avoid confusion ([4bf17d8](https://github.com/opening-hours/opening_hours.js/commit/4bf17d8be6e082c8fc0b56c19c55691154732030))
* **evaluation-tool:** remove term "GPG" from noscript HTML tag ([aa8e75c](https://github.com/opening-hours/opening_hours.js/commit/aa8e75c621154f2067dc65620b15d8efa8625e16))
* give more specific commit message example ([972558c](https://github.com/opening-hours/opening_hours.js/commit/972558c0a1ff7d29faf09c0b7fb4ca445b4a527c))
* **readme:** mention Major Evaluation Tool Redesign under Maintainers ([5d076c8](https://github.com/opening-hours/opening_hours.js/commit/5d076c84f8dffa75621c9e53fd02569ec68c827f)), closes [#542](https://github.com/opening-hours/opening_hours.js/issues/542)
* update osm-tag-data-check to osm-tag-data-taginfo-check ([25812d6](https://github.com/opening-hours/opening_hours.js/commit/25812d6c6c3da2d89966e5f6d523cd480d0044b1))
* update Releasing section ([7c0da2f](https://github.com/opening-hours/opening_hours.js/commit/7c0da2f554275cca35d99cafdd3dfb2c4b99a324))
* update VCS URL of YoHours ([6974460](https://github.com/opening-hours/opening_hours.js/commit/6974460d052b7ef3e29ae6934c1001c36afea401))


### Code Refactoring

* **evaluation-tool:** export module state from helpers/main instead of window globals ([acb9393](https://github.com/opening-hours/opening_hours.js/commit/acb9393717711b5226477d9ebdb78ae0adfca973))
* **evaluation-tool:** extract inline scripts ([680d323](https://github.com/opening-hours/opening_hours.js/commit/680d32328ca3d5f992ef29b05d8f03a3e7beb998))
* **evaluation-tool:** improve handleDiffComparison type safety and readability ([84fa9a8](https://github.com/opening-hours/opening_hours.js/commit/84fa9a8711b78c7084c528c7794085fa63d7e0f7))
* **evaluation-tool:** improve readability of generateValueExplanation ([73ac361](https://github.com/opening-hours/opening_hours.js/commit/73ac36193f18df4408de1297e5850b986d94008d))
* **evaluation-tool:** merge example lists ([1ec616a](https://github.com/opening-hours/opening_hours.js/commit/1ec616a34f6bfeacc314454e1d08339d7de613d9)), closes [#103](https://github.com/opening-hours/opening_hours.js/issues/103)
* **evaluation-tool:** migrate to ES modules ([714eb22](https://github.com/opening-hours/opening_hours.js/commit/714eb22d25c044dc664b0486b3afe6b015f3a7de))
* **evaluation-tool:** modernize Nominatim geocoding ([4e0b3d8](https://github.com/opening-hours/opening_hours.js/commit/4e0b3d8b9ac108c1261fe02383aab8329bbb32a6))
* **evaluation-tool:** move script tags to head with defer ([18b0499](https://github.com/opening-hours/opening_hours.js/commit/18b049999a65f2d2eaaaa885a739af119121c5fb))
* **evaluation-tool:** remove unused hidden iframe ([9f7bced](https://github.com/opening-hours/opening_hours.js/commit/9f7bced69f33d3cb67aafc23b543678f296cde8d))
* **evaluation-tool:** rename printDate func to toISODateString ([d15af56](https://github.com/opening-hours/opening_hours.js/commit/d15af566a8664fd3ac47cd6ced03999894f18b66))
* **evaluation-tool:** replace `javascript:` URLs with event delegation ([3172e07](https://github.com/opening-hours/opening_hours.js/commit/3172e0768d8f90fe20a8e5c2fb974455a1e7ed8d))
* **evaluation-tool:** replace jQuery with modern vanilla JavaScript ([7e450d0](https://github.com/opening-hours/opening_hours.js/commit/7e450d099103c012d512f81f65115ed60326c024))
* **evaluation-tool:** replace repetitive inline handlers with event delegation ([b3cf85f](https://github.com/opening-hours/opening_hours.js/commit/b3cf85fca535d3cd09a5930c1208b89ffe14e52b))
* **evaluation-tool:** replace XMLHttpRequest with fetch API ([190989d](https://github.com/opening-hours/opening_hours.js/commit/190989d6ed14ef1cb9af4456aa30bde064fa9a4e))
* **evaluation-tool:** simplify and modernize permalink generation ([aa06419](https://github.com/opening-hours/opening_hours.js/commit/aa06419823316da6fe2a22a55afb7fcfbc77920f))
* **evaluation-tool:** simplify initialization flow ([72f5e9c](https://github.com/opening-hours/opening_hours.js/commit/72f5e9c4d6e3f8a549455de58cde899e75d00405))
* **evaluation-tool:** streamline DOM manipulation by removing unnecessary checks ([1ca6e20](https://github.com/opening-hours/opening_hours.js/commit/1ca6e20ed826eee2fa4c6452e29479a1e83597f3))
* **evaluation-tool:** use semantic HTML elements ([b5b8fe7](https://github.com/opening-hours/opening_hours.js/commit/b5b8fe799dc30957ca8ab28bae805fb7801b4f1c))
* **evaluation-tool:** use template literals and const/let ([386d600](https://github.com/opening-hours/opening_hours.js/commit/386d600aeeb87ad7d41551beb39ada16ce713781))
* **evaluation-tool:** use URLSearchParams in page initialization ([3851dfb](https://github.com/opening-hours/opening_hours.js/commit/3851dfb21711a2b62a98b02c9949496b7a2c0ddf))
* **holiday:** extract parseSingleHolidayToken and simplify main loop ([3b593f9](https://github.com/opening-hours/opening_hours.js/commit/3b593f9ab9eb0e9a4ade675af5a6931213dcc79e))
* **PH:** extract public holiday selector as standalone function ([e5d4aa1](https://github.com/opening-hours/opening_hours.js/commit/e5d4aa1b6f332f004f7f9fd8a6cbf2ae95ce59d6))
* replace i18next with lightweight custom i18n in core library ([96972fd](https://github.com/opening-hours/opening_hours.js/commit/96972fda2ee702767b8928024531071a37db193a))
* **SH:** extract helper functions for date/range handling ([217b4e9](https://github.com/opening-hours/opening_hours.js/commit/217b4e9fda4279c861e71a4ba1548c8518684934))
* **SH:** extract school holiday selector as standalone function ([85692a1](https://github.com/opening-hours/opening_hours.js/commit/85692a1f8c2e891a5934ddd6747fa332f1240a89)), closes [#75](https://github.com/opening-hours/opening_hours.js/issues/75)
* **SH:** make school holiday parsing independent of data order ([7320458](https://github.com/opening-hours/opening_hours.js/commit/7320458df7426a41c226448fd76d9583bbf8acab))

## [3.10.0](https://github.com/opening-hours/opening_hours.js/compare/v3.10.0-rc.1...v3.10.0) (2025-12-22)

## [3.10.0-rc.1](https://github.com/opening-hours/opening_hours.js/compare/v3.10.0-rc.0...v3.10.0-rc.1) (2025-12-21)


### Bug Fixes

* include opening_hours.js that is referenced as main in package.json ([bde66e9](https://github.com/opening-hours/opening_hours.js/commit/bde66e9b649dddd158092e4acd20b42e915f1cfe))

## [3.10.0-rc.0](https://github.com/opening-hours/opening_hours.js/compare/v3.9.0...v3.10.0-rc.0) (2025-12-21)


### Features

* Add 24/12 as holiday in pl ([1a979cf](https://github.com/opening-hours/opening_hours.js/commit/1a979cf857b9b67cf432fa2a2f6d26240e175c9c))
* add script to update German shool holidays ([d9113ff](https://github.com/opening-hours/opening_hours.js/commit/d9113ffe129af8e733089689e41900ca69c3dc6e))
* **build:** add ESM build to npm package ([79428b4](https://github.com/opening-hours/opening_hours.js/commit/79428b4d9b38fd389547e4d06f32deb6364a00e2))
* **DE:** update Frauentag states to include Mecklenburg-Vorpommern ([66e71c5](https://github.com/opening-hours/opening_hours.js/commit/66e71c5ffc31e6625c469acc4367a5346a61ca37))


### Bug Fixes

* add missing `country_code` to `xa.yaml` ([e869d1f](https://github.com/opening-hours/opening_hours.js/commit/e869d1fd8c9a932fd1222df0e637449569afd653))
* handle markdown issues found by new linter plugin ([12a4e61](https://github.com/opening-hours/opening_hours.js/commit/12a4e61276599ca2e1e9b8d981c36bea863763a0))
* localize expected test strings for German locale ([3f63c97](https://github.com/opening-hours/opening_hours.js/commit/3f63c9758ec74117688ebf545c44bb20852c00a0))
* resume periodic week schedules mid-range ([84a4e23](https://github.com/opening-hours/opening_hours.js/commit/84a4e23d23ebc0609eff240452b658f04057e46c)), closes [#524](https://github.com/opening-hours/opening_hours.js/issues/524)
* **test:** correct two `sunrise` test expectations to match SunCalc output ([c0309cf](https://github.com/opening-hours/opening_hours.js/commit/c0309cfbcd2013ab4b78ccd1fb27fc738e9fdd5c))
* update `package-json-validator` command to use `pjv.js` ([fede2d4](https://github.com/opening-hours/opening_hours.js/commit/fede2d4e82ae2901453d365df2c464955e6acf5d))
* update script paths and use python for regex search execution ([d12eab6](https://github.com/opening-hours/opening_hours.js/commit/d12eab6ffa3ad4bbbfc590899bf5b220063cd0cc))
* update syntax in `regex_search.py` ([6fe31e5](https://github.com/opening-hours/opening_hours.js/commit/6fe31e5016ed065c65f26a2d48b5dcbd4b47299a))
* use full date comparison for constrained weekday matching ([e1a91cd](https://github.com/opening-hours/opening_hours.js/commit/e1a91cd3517e27ae088fabe9da4093779aa8f3b2))

## Changelog of v3.9.0 and below

For v3.9.0 and below, the changelog was written manually. The project adhered
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) and
[human-readable changelog](https://keepachangelog.com/en/0.3.0/).

Note that most of the v2.X.Z releases have not been added to the changelog yet.

## Authors

- [AMDmi3] - Dmitry Marakasov (original author)
- [ypid] - Robin Schneider (author, maintainer)

## Contributors

- [putnik] - Sergey Leschina
- [Cactusbone] - Charly Koza
- [don-vip] - Vincent Privat
- [sesam] - Simon B.
- [NonnEmilia]
- [damjang]
- [jgpacker] - João G. Packer
- [openfirmware] - James Badger
- [burrbull] - Zgarbul Andrey
- [blorger] - Blaž Lorger
- [dmromanov] - Dmitrii Romanov
- [maxerickson]
- [amenk] - Alexander Menk
- [edqd]
- [simon04] - Simon Legner
- [MKnight] - Michael Knight
- [elgaard] - Niels Elgaard Larsen
- [afita] - Adrian Fita
- [sanderd17]
- [marcgemis]
- [drMerry]
- [endro]
- [rmikke] - Ryszard Mikke
- [VorpalBlade] - Arvid Norlander
- [mmn] - Mikael Nordfeldth
- [adrianojbr]
- [AndreasTUHU]
- [mkyral] - Marián Kyral
- [pke] - Philipp Kursawe
- [spawn-guy] - Paul Rysiavets
- [bugvillage]
- [ItsNotYou]
- [chiak597]
- [skifans] - Alex
- [shouze] - Sébastien HOUZÉ
- [Gazer75]
- [yourock17]
- [urbalazs] - Balázs Úr
- [HolgerJeromin] - Holger Jeromin
- [Gerw88]
- [sommerluk] - Lukas Sommer
- [Discostu36] - Michael
- [debyos] - Gábor Babos
- [StephanGeorg] - Stephan Georg
- [hariskar] - Haris K
- [Virtakuono] - Juho Häppölä
- [blef00fr]
- [mstock] - Manfred Stock
- [emilsivro]
- [simonpoole] - Simon Poole
- [jmontane] - Joan Montané
- [Mortein] - Kiel Hurley
- [stefanct] - Stefan Tauner
- [KristjanESPERANTO] - Kristjan
- [Robot8A] - Héctor Ochoa Ortiz
- [pietervdvn] - Pieter Vander Vennet
- [napei] - Nathaniel Peiffer
- [fodor0205]
- [goodudetheboy] - Vuong Ho
- [MerlinPerrotLegler] - Merlin Perrot

Thanks very much to all contributors!

### Supporters

- [iMi digital]
- [AddisMap]

Thanks for helping by allowing employees to work on the project during
work hours!

## [v3.9.0](https://github.com/opening-hours/opening_hours.js/compare/v3.8.0...v3.9.0) - 2025-05-31

[v3.9.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.9.0+is%3Aclosed)

### Added

- Public holiday definitions added:
  - Chinese (#406)
  - Croatian
  - Luxembourg (#460)
  - Namibian (#452)
- School holiday definitions added:
  - Croatian
  - France
  - Luxembourg (#460)

### Changed

- Public holiday definitions updated:
  - Argentina (#456)
  - Swedish and Finnish (#465)
- School holiday definitions updated:
  - Belgium (#457)
  - German (#468)
  - Hungarian (#466)
- Evaluation tool: Optimize "Error and warning messages" layout
- chore: Update CI in `ci.yml` (#468)
  - Replace deprecated `set-output`
  - Test with maintained node versions
  - Update actions
- chore: Upgrade `colors`, `husky` and `eslint` (#468)
- chore: Update dependencies (#468)
- chore: Move minification into rollup and remove `esbuild` (#468)
- chore: Also build sourcemap to minified files (#468)
- chore: Add code-style-check to CI (#468)
- chore: Change benchmark script to esm (#468)
- ci: switch to LTS Node.js version for code style check in workflow (#488)
- ci: update supported Node.js versions in CI workflow (#488)

### Fixed

- JOSM remote control was not working because it was trying to be accessed as <https://localhost:8111/>. Switch to HTTP.
- Evaluation tool: Fix timebar wrap on certain zoom levels in Firefox (issue \#419)
- Evaluation tool: Fix Russian and Ukrainian pluralization by updating `i18next` and using API version V4 (#468)
- chore: Drop `yamlToJson.mjs` (#468) - There are better tools like <https://mikefarah.gitbook.io/yq> that do this. No need to maintain our own.
- chore: Fix `make list` (#468)

## [v3.8.0](https://github.com/opening-hours/opening_hours.js/compare/v3.7.0...v3.8.0) - 2022-05-18

### Added

- Public holiday definitions added:
  - Argentina - Japanese
- Localizations added:
  - Vietnamese
  - Japanese

### Changed

- School holiday definitions updated:
  - Romania
  - France

### Fixed

- Typing for typescript

## [v3.7.0](https://github.com/opening-hours/opening_hours.js/compare/v3.6.0...v3.7.0) - 2021-07-24

[v3.7.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.7.0+is%3Aclosed)

### Added

- Typing for typescript \[[MerlinPerrotLegler]]

## [v3.6.0](https://github.com/opening-hours/opening_hours.js/compare/v3.5.0...v3.6.0) - 2021-04-24

[v3.6.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.6.0+is%3Aclosed)

### Added

- Public holiday definitions added:
  - Australia \[[yourock17], [ypid]]
  - England and Wales \[[skifans], [simon04]]
  - Finland \[[Virtakuono]]
  - Greece \[[hariskar]]
  - Ireland \[[Gerw88], [ypid]]
  - Ivory Coast \[[sommerluk], [ypid]]
  - New Zealand \[[Mortein]]
  - Norway \[[Gazer75]]
  - Spain \[[jmontane]]
  - Switzerland \[[mstock], [emilsivro], [simonpoole], [ypid]]
  - Vietnam \[[goodudetheboy]]
- School holiday definitions added:
  - Austria \[[simon04]]
  - Belgium \[[pietervdvn]]
  - France \[[blef00fr], [ypid]]
  - Germany 2017 until 2024 \[[ypid], [KristjanESPERANTO]]
  - Greece \[[hariskar], [ypid]]
- Added Easter Sunday to Slovak holidays. \[[chiak597]]
- Localizations added:
  - Hungarian \[[urbalazs], [debyos]]
  - Spanish \[[Robot8A], [ypid]]
- Translate error tolerance warnings into German. \[[ypid]]
- Add +/-1 week button to evaluation tool. \[[stefanct]]
- Add additional warnings:
  - Misused `.` character. Example: `Jan 01,Dec 24.-25.`. \[[ypid]]
  - Trailing `,` after time selector. Example: `We 12:00-18:00,`. \[[ypid]]
  - Additional rule which evaluates to closed. Example: `Mo-Fr 10:00-20:00, We off`. \[[ypid]]
  - Value consists of multiple rules each only using a time selector. Example: `11:30-14:30;17:30-23:00`. \[[ypid]]
  - Potentially missing use of `<additional_rule_separator>` if the previous rule has a time range which wraps over midnight and the current rule matches one of the following days of the previous rule. One that the warning is not emitted in case wide range selectors are used in both involved rules to avoid a false positive warning where the two rules would never match days directly following each other. Nevertheless this check has false positives and which can be ignored in cases mentioned in the warning. Example: `Fr 22:00-04:00; Sa 21:00-04:00` \[[ypid]]
- Extend error tolerance:
  - Handle super/subscript digits properly. Example: `Mo 00³°-¹⁴:⁰⁹`. \[[ypid]]
  - Handle misused `.` character following a number. Example: `Jan 01,Dec 24.-25.`. \[[ypid]]

### Changed

- Public holiday definitions updated:
  - Germany \[[StephanGeorg]]
- Migrated to use [ES2015 modules](https://exploringjs.com/es6/ch_modules.html) and [rollup](https://rollupjs.org/) for module bundling. \[[simon04]]
- Increased NodeJS version requirement to `10.0.0`. \[[ypid]]
- Update to holiday definition format 2.2.0. Holidays are now maintained in YAML files, one for each country. \[[ypid]]
- Update to holiday definition format 3.0.0. Use nested key-value pairs instead of arrays with a known structure. \[[ypid]]
- Rework the way Nominatim responses are handled (used for testing). \[[ypid]]
- Allow "gaps" in school holiday definitions. This became necessary because countries/states might add/remove holidays like winter holidays from one year to another. \[[ypid]]
- Error tolerance: For a value such as `Mo-Fr 08:00-12:00 by_appointment` the tool did previously suggest to use `Mo-Fr 08:00-12:00 "on appointment"` but as whether to use `by appointment` or `on appointment` is not defined the tool now just uses the already given variant (`Mo-Fr 08:00-12:00 "by appointment"` in this case). \[[ypid]]
- Error tolerance: Interpret the German `werktags?` as `Mo-Sa` instead of `Mo-Fr`. Ref: [§ 3 Bundesurlaubsgesetz (BUrlG)](https://www.gesetze-im-internet.de/burlg/__3.html). \[[ypid]]
- Make error tolerance warnings translatable. \[[ypid]]
- Improved performance of common constructor calls by factor 6! \[[ypid]]
- Improve number input in the evaluation tool and other HTML and CSS improvements. Useful for example on mobile devices. \[[HolgerJeromin], [ypid]]
- Change from localized dates to ISO 8601 in evaluation tool. The syntax has no support for legacy stuff like AM/PM or weirdly written dates anyway. Commit to ISO 8601 all the way regardless of local quirks. \[[ypid]]
- Merge country into state holidays. This avoids repeating country-wide holidays. \[[simon04]]
- Update simple HTML usage example for using the library in a website. [[KristjanESPERANTO], [ypid]\]
- Replaced moment.js with Date.toLocaleString \[[simon04]]
- Change directory layout of the project. \[[napei], [ypid]]
- Switch from i18next-client to i18next dependency (no longer as peer dependency). \[[fodor0205], [ypid]]

### Fixed

- Fix German public holiday definitions. Since 2018, Reformationstag is also a public holiday in Bremen, Schleswig-Holstein, Niedersachsen and Hamburg. \[[Discostu36], [ypid]]
- Fix Russian public holiday definitions. Regions where not in local language and thus not matched properly. \[[ypid]]
- Fix school holiday selector code which caused the main selector traversal function to not advance any further (returning closed for all following dates) after the school holiday selector code hit a holiday definition ending on the last day of the year. \[[ypid]]
- Fix `check-diff-%.js` Makefile target. `git diff` might not have shown changes or failed to return with an error before. \[[ypid]]
- Fix support for legacy browsers (IE) with using proper for...in loops. \[[shouze]]
- Error tolerance: Fix mapping of Spanish weekdays. \[[maxerickson]]
- Do not zero pad `positive_number` symbols by default in `oh.prettifyValue`. \[[ypid]]

## [v3.5.0](https://github.com/opening-hours/opening_hours.js/compare/v3.4.0...v3.5.0) - 2017-02-17

[v3.5.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.5.0+is%3Aclosed)

### Added

- Public holiday definitions added:
  - Brazil \[[adrianojbr]]
  - Sweden \[[VorpalBlade], [mmn], [ypid]]
  - Poland \[[endro], [rmikke]]
  - Czech \[[mkyral]]
  - Hungary \[[AndreasTUHU]]
  - Slovakia \[[chiak597]]
- School holiday definitions added: Hungary \[[AndreasTUHU]]
- Changelog file. \[[ypid]]
- Holidays definition documentation 2.1.0. \[[ypid]]
- AMD with RequireJS. \[[ItsNotYou]]
- Test the package on Travis CI against a version matrix (refer to `.travis.yml` for details). \[[ypid]]

### Changed

- Make the evaluation tool prettier. \[[MKnight]]
- Use `peerDependencies` to allow dependency reuse by other npm packages. \[[pke], [ypid]]
- Use caret ranges for all npm dependencies. \[[ypid], [pke]]
- Increased NodeJS version requirement to `0.12.3` which fixes one test case. \[[ypid]]

### Fixed

- Public holiday definitions fixed:
  - Germany, Saxony: Add missing "Buß- und Bettag" to the public holiday definition of \[[bugvillage], [ypid]]
  - Fix the `getDateOfWeekdayInDateRange` helper function used to calculate PH of Sweden and Germany Saxony. PH definitions using this functions might have been wrong before. \[[ypid]]
- Fix timezone problem in `PH_SH_exporter.js` (local time was interpreted as UTC). \[[ypid]]
- Fix handling of legacy 12-hour clock format. `12:xxAM` and `12:xxPM` was handled incorrectly! \[[ypid]]
- Fix timezone issue for `PH_SH_exporter.js` unless the `--omit-date-hyphens` option was given. Exported dates which are in DST might be wrong when your system is in a timezone with DST and DST was not active when you run the script. \[[ypid]]
- Fix current week number calculation which was caused by incorrect use of `new Date()` which is a "Reactive" variable. \[[spawn-guy]]

## [v3.4.0](https://github.com/opening-hours/opening_hours.js/compare/v3.3.0...v3.4.0) - 2016-01-02

[v3.4.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.4.0+is%3Aclosed)

### Added

- Public holiday definitions added:
  - Danish \[[elgaard]]
  - Denmark \[[elgaard]]
  - Belgium \[[sanderd17], [marcgemis]]
  - Romania \[[afita]]
  - Netherlands \[[drMerry]]
- School holiday definitions added: Romania \[[afita]]
- Localizations added: Dutch \[[marcgemis]]
- Added simple HTML usage example for using the library in a website. \[[ypid]]
- Browserified the library. \[[simon04]]
- `oh.isEqualTo`: Implemented check if two oh objects have the same meaning (are equal). \[[ypid]]
- Expose `oh.isEqualTo` in the evaluation tool. \[[ypid]]

### Changed

- Changed license to LGPL-3.0-only. \[[ypid]]
- Refer to YoHours in the evaluation tool. \[[ypid]]
- Use HTTPS everywhere (in the documentation and in code comments). \[[ypid]]

### Fixed

- Lots of small bugs and typos fixes. \[[ypid]]
- No global locale change. \[[ypid]]

## [v3.3.0](https://github.com/opening-hours/opening_hours.js/compare/v3.2.0...v3.3.0) - 2015-08-02

[v3.3.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.3.0+is%3Aclosed)

### Added

- Public holiday definitions added: Czech Republic \[[edqd]]
- Support for localized error and warning messages. \[[amenk] funded by [iMi digital] and [AddisMap]]
- Support to localize oh.prettifyValue opening_hours value. \[[amenk] funded by [iMi digital] and [AddisMap]]
- Wrote SH_batch_exporter.sh and added support to write (SH) definitions for all states in Germany. \[[ypid]]
- Added more tests to the test framework. \[[ypid]]

### Changed

- Updated translation modules to latest versions.

### Fixed

- Fixed false positive warning for missing PH for value 'PH'.
- Fixed evaluation of SH after year wrap (of by one).

## [v3.2.0](https://github.com/opening-hours/opening_hours.js/compare/v3.1.1...v3.2) - 2015-05-16

[v3.2.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.2+is%3Aclosed)

### Added

- Show warning for missing PH. Required API extension (fully backwards compatible, upgrade recommended).
- Show warning for year in past, not year range.
- Added more error checking and tests for: Wrong constructor call, e.g bad parameters.
- Added more tests to the test framework.

### Changed

- Improved input/error tolerance.
- Refactored source code.
- Updated examples in evaluation tool.
- Statistics: Optimized Overpass import.
- Statistics: Fixed wrong stats for 'not prettified'.
- Statistics: real_test.js: Implemented punchcard weekly report generation. See [blog post](https://www.openstreetmap.org/user/ypid/diary/34881).
- Statistics: Wrote `gen_weekly_task_report`.

## [v3.1.1](https://github.com/opening-hours/opening_hours.js/compare/v3.1.0...v3.1.1) - 2015-04-12

[v3.1.1 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.1.1+is%3Aclosed)

### Added

- Public holiday definitions added: Italian \[[damjang], [ypid]]
- Added support to use data from the Overpass API to generate statistics.

### Changed

- Give better error message for wrong usage of `<additional_rule_separator>`.
- Always use strict `===` comparison in JavaScript.

## [v3.1.0](https://github.com/opening-hours/opening_hours.js/compare/v3.0.2...v3.1.0) - 2015-02-15

[v3.1.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.1.0+is%3Aclosed)

### Added

- Public holiday definitions added:
  - USA and python script for testing the holiday JSON (ref: [us_holidays](https://github.com/maxerickson/us_holidays)) \[[maxerickson]]

### Fixed

- Public holiday definitions fixed: France

## [v3.0.2](https://github.com/opening-hours/opening_hours.js/compare/v3.0.1...v3.0.2) - 2015-01-24

### Added

- Added `make release` target.

### Changed

- package.json: Narrowed down version of dependencies.
- Enhanced Makefile.
- Updated README.md

## [v3.0.1](https://github.com/opening-hours/opening_hours.js/compare/v3.0.0...v3.0.1) - 2015-01-24

[v3.0.1 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.0.1+is%3Aclosed)

### Added

- Public holiday definitions added: Russian \[[dmromanov]]
- Improved error tolerance for values `bis open end` and `Sonn- und Feiertags`.
- real_test.js: Added the following OSM tags to the evaluation: - Key:happy_hours - Key:delivery_hours - Key:opening_hours:delivery
- Evaluation tool: Added `noscript` tag to give a hint to the user to enable JavaScript.

### Fixed

- Fixed up README.md.
- Fixed error when parsing input value `SH off; Mo-Sa 18:00+`.
- Require 2.7.x of the moment library because of API change in recent versions.

## [v3.0.0](https://github.com/opening-hours/opening_hours.js/compare/v2.1.9...v3.0.0) - 2014-09-08

[v3.0.0 milestone](https://github.com/opening-hours/opening_hours.js/issues?q=milestone%3Av3.0.0+is%3Aclosed)

### Added

- Release notes.
- `oh.prettifyValue`: Implemented selector reordering.
- `oh.prettifyValue`: Changed API for optional parameters. API is backwards compatible in case you are not using any of the optional parameters.
- Evaluation tool: Highlight selectors and other tokens and give more information.
- real_test.js: Write verbose log file for all values and states.
- real_test.js: Added tag filter command line parameter and csv stats output.
- Created favicon.
- Bundle (and test) minified version as `opening_hours.min.js`.
- More unit tests:
  - Rule has no time selector.
  - Changed default state not first rule like `Mo 12:00-14:00; closed`.
  - Valid use of `<separator_for_readability>`.
  - And more.

### Changed

- `oh.getMatchingRule`: Changed API. Not backwards compatible.
- Week selector rework. Using ISO 8601 week dates.
- Made second rule of '07:00+,12:00-16:00; 16:00-24:00 closed "needed because of open end"' obsolete.
- Improved error tolerance.
- real_test.js: Enhanced implementation.

### Fixed

- Fixed evaluation for some (not to often used) values.
- Optimized source code with JSHint. Some internal variables where defined in global scope.
- Removed duplicate warnings for `test.addShouldWarn` in test framework.

## [v2.1.9](https://github.com/opening-hours/opening_hours.js/compare/v2.1.8...v2.1.9) - 2014-08-17

### Added

- Many more unit tests.
- Internal tokens array documentation.
- Using moment.js for date localization.

### Changed

- Many improve error tolerance: comments, am/pm time format, …
- Updated examples in the evaluation tool.
- Internal refactoring and enhancements.

### Fixed

- Fixed problems reported by `real_test`
- Fixed bug in test framework.

## [v2.1.8](https://github.com/opening-hours/opening_hours.js/compare/v2.1.7...v2.1.8) - 2014-04-26

### Added

- Public holiday definitions added: Canadian \[[openfirmware]], Ukraine \[[burrbull]], Slovenian \[[blorger]]
- Localizations added: Ukrainian \[[burrbull]]

### Fixed

- Localizations fixed: Russian \[[openfirmware]]

## [v2.1.0](https://github.com/opening-hours/opening_hours.js/compare/v2.0.0...v2.1.0) - 2014-03-03

### Added

- Public holiday definitions added: French \[[don-vip]]
- Localizations added: French \[[don-vip]], Ukrainian \[[jgpacker]], Italian \[[NonnEmilia]]

### Fixed

- Docs: Improved understandability of overlapping rules in README.md. \[[sesam]]

## [v2.0.0](https://github.com/opening-hours/opening_hours.js/compare/v1.0.0...v2.0.0) - 2013-10-27

### Added

- `package.json` file. \[[Cactusbone]]

## v1.0.0 - 2013-01-12

### Added

- Initial coding and design. \[[AMDmi3]]

### Changed

- demo page (now called evaluation tool) improvements. \[[putnik]]

[AMDmi3]: https://github.com/AMDmi3
[ypid]: https://me.ypid.de/
[putnik]: https://github.com/putnik
[Cactusbone]: https://github.com/Cactusbone
[don-vip]: https://github.com/don-vip
[sesam]: https://github.com/sesam
[NonnEmilia]: https://github.com/NonnEmilia
[damjang]: https://github.com/damjang
[jgpacker]: https://github.com/jgpacker
[openfirmware]: https://github.com/openfirmware
[burrbull]: https://github.com/burrbull
[blorger]: https://github.com/blorger
[dmromanov]: https://github.com/dmromanov
[maxerickson]: https://github.com/maxerickson
[amenk]: https://github.com/amenk
[edqd]: https://github.com/edqd
[simon04]: https://github.com/simon04
[MKnight]: https://github.com/dex2000
[elgaard]: https://github.com/elgaard
[afita]: https://github.com/afita
[sanderd17]: https://github.com/sanderd17
[marcgemis]: https://github.com/marcgemis
[drMerry]: https://github.com/drMerry
[endro]: https://github.com/endro
[rmikke]: https://github.com/rmikke
[VorpalBlade]: https://github.com/VorpalBlade
[mmn]: https://blog.mmn-o.se/
[adrianojbr]: https://github.com/adrianojbr
[AndreasTUHU]: https://github.com/AndreasTUHU
[mkyral]: https://github.com/mkyral
[pke]: https://github.com/pke
[spawn-guy]: https://github.com/spawn-guy
[bugvillage]: https://github.com/bugvillage
[ItsNotYou]: https://github.com/ItsNotYou
[chiak597]: https://github.com/chiak597
[skifans]: https://github.com/skifans
[shouze]: https://github.com/shouze
[Gazer75]: https://github.com/Gazer75
[yourock17]: https://github.com/yourock17
[urbalazs]: https://github.com/urbalazs
[HolgerJeromin]: https://github.com/HolgerJeromin
[Gerw88]: https://github.com/Gerw88
[sommerluk]: https://github.com/sommerluk
[Discostu36]: https://github.com/Discostu36
[debyos]: https://github.com/debyos
[StephanGeorg]: https://github.com/StephanGeorg
[hariskar]: https://github.com/hariskar
[Virtakuono]: https://github.com/Virtakuono
[blef00fr]: https://github.com/blef00fr
[mstock]: https://github.com/mstock
[emilsivro]: https://github.com/emilsivro
[simonpoole]: https://github.com/simonpoole
[jmontane]: https://github.com/jmontane
[Mortein]: https://github.com/Mortein
[stefanct]: https://github.com/stefanct
[KristjanESPERANTO]: https://github.com/KristjanESPERANTO
[Robot8A]: https://www.openstreetmap.org/user/Robot8A
[pietervdvn]: https://github.com/pietervdvn
[napei]: https://nathaniel.peiffer.com.au/
[fodor0205]: https://github.com/fodor0205
[goodudetheboy]: https://github.com/goodudetheboy
[MerlinPerrotLegler]: https://github.com/MerlinPerrotLegler
[iMi digital]: https://www.imi-digital.de/
[AddisMap]: https://www.addismap.com/
