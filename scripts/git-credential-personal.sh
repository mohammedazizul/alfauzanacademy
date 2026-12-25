#!/bin/sh
# Repo-only GitHub credentials. Reads ignored local files; never prints the token
# except on the Git credential helper stdout password line.

root="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
token_file="$root/.github-personal-token"
user_file="$root/.github-personal-username"

if [ ! -f "$token_file" ] || [ ! -f "$user_file" ]; then
  exit 0
fi

username=$(tr -d '\n' < "$user_file")
token=$(tr -d '\n' < "$token_file")

if [ -z "$username" ] || [ -z "$token" ]; then
  exit 0
fi

echo "username=$username"
echo "password=$token"
