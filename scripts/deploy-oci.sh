#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
site=jovidalao-blog
host=jovidalao.com
if [[ "${SITE:-}" == peelday || "${SITE:-}" == converloop ]]; then
  echo 'This command deploys only the personal site; unset SITE first.' >&2
  exit 1
fi
pnpm build
pnpm typecheck
pnpm check:static
revision=$(git rev-parse --short HEAD)
release="$(date -u +%Y%m%dT%H%M%SZ)-${revision}"
archive=$(mktemp "${TMPDIR:-/tmp}/oci-site.XXXXXX")
trap 'rm -f "$archive"' EXIT
COPYFILE_DISABLE=1 tar --no-xattrs -czf "$archive" -C out .
scp -i "$HOME/.ssh/oci_rsa" "$archive" "ubuntu@161.33.237.25:/tmp/${site}-${release}.tar.gz"
ssh -i "$HOME/.ssh/oci_rsa" ubuntu@161.33.237.25 sudo -n bash -s -- "$site" "$release" "$revision" <<'REMOTE'
set -euo pipefail
site=$1 release=$2 revision=$3
case "$site" in converloopai|jovidalao-blog) ;; *) exit 1 ;; esac
root="/var/www/$site"
previous=$(readlink "$root/current")
mkdir "$root/releases/$release"
tar --warning=no-unknown-keyword --no-same-owner --no-same-permissions -xzf "/tmp/$site-$release.tar.gz" -C "$root/releases/$release"
chmod -R a+rX "$root/releases/$release"
# Keep old immutable bundles usable by visitors with cached HTML or open tabs.
cp -a --update=none "$root/current/_next/static/." "$root/releases/$release/_next/static/"
ln -s "releases/$release" "$root/.current-$release"
mv -Tf "$root/.current-$release" "$root/current"
config="/etc/nginx/sites-available/$site.nginx"
cp "$config" "$config.before-$release"
rollback() {
  ln -s "$previous" "$root/.rollback-$release"
  mv -Tf "$root/.rollback-$release" "$root/current"
  cp "$config.before-$release" "$config"
  systemctl reload nginx
}
trap rollback ERR
sed -i "s/X-Site-Revision \"[^\"]*\"/X-Site-Revision \"$revision\"/" "$config"
nginx -t
systemctl reload nginx
curl --fail --silent --show-error -H "Host: $(test "$site" = converloopai && echo converloopai.com || echo jovidalao.com)" http://127.0.0.1:8080/ >/dev/null
trap - ERR
rm "/tmp/$site-$release.tar.gz"
echo "Published $site release $release; previous release: $previous"
REMOTE
curl --fail --silent --show-error -D - "https://$host/?release=$release" -o /dev/null
