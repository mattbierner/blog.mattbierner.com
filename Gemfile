source "https://rubygems.org"

# Matches the gem versions that GitHub Pages builds the site with (including jekyll-feed,
# jekyll-sitemap, and jekyll-paginate). To upgrade, run `bundle update github-pages`.
gem "github-pages", group: :jekyll_plugins

# Needed by `jekyll serve` since webrick is no longer bundled with Ruby 3+
gem "webrick"

# Windows does not include zoneinfo files, so bundle the tzinfo-data gem
gem "tzinfo-data", platforms: [:windows, :jruby]

# Performance-booster for watching directories on Windows
gem "wdm", "~> 0.2" if Gem.win_platform?
